using E_Commerce.Authentication;
using E_Commerce.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace E_Commerce.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly IConfiguration _configuration;
        private readonly ILogger<AuthController> _logger;

        public AuthController(
            UserManager<ApplicationUser> userManager,
            RoleManager<IdentityRole> roleManager,
            IConfiguration configuration,
            ILogger<AuthController> logger)
        {
            _userManager = userManager;
            _roleManager = roleManager;
            _configuration = configuration;
            _logger = logger;
        }

        // ---------- Register ----------
        [HttpPost("register")]
        [AllowAnonymous]
        public async Task<IActionResult> Register([FromBody] RegisterModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var userExists = await _userManager.FindByEmailAsync(model.Email);
            if (userExists != null)
            {
                _logger.LogWarning("Registration failed: User with email {Email} already exists.", model.Email);
                return StatusCode(StatusCodes.Status409Conflict,
                    new Response { Status = "Error", Message = "User already exists!" });
            }

            ApplicationUser user = new ApplicationUser
            {
                Email = model.Email,
                UserName = model.Email,
                FullName = model.FullName,
                SellerName = model.SellerName,
                Address = model.Address,
                SecurityStamp = Guid.NewGuid().ToString()
            };

            var result = await _userManager.CreateAsync(user, model.Password);
            if (!result.Succeeded)
            {
                var errors = string.Join(", ", result.Errors.Select(e => e.Description));
                _logger.LogError("User creation failed for {Email}: {Errors}", model.Email, errors);
                return StatusCode(StatusCodes.Status500InternalServerError,
                    new Response { Status = "Error", Message = "User creation failed! " + errors });
            }

            if (!await _roleManager.RoleExistsAsync(model.Role))
            {
                await _roleManager.CreateAsync(new IdentityRole(model.Role));
                _logger.LogInformation("Role {Role} created dynamically.", model.Role);
            }

            await _userManager.AddToRoleAsync(user, model.Role);
            _logger.LogInformation("New user registered: {Email}, Role: {Role}", model.Email, model.Role);

            return Ok(new Response { Status = "Success", Message = $"User created successfully with role {model.Role}!" });
        }

        // ---------- Login ----------
        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<IActionResult> Login([FromBody] LoginModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = await _userManager.FindByEmailAsync(model.Email);
            if (user == null || !await _userManager.CheckPasswordAsync(user, model.Password))
            {
                _logger.LogWarning("Login failed for {Email}: Invalid credentials", model.Email);
                return Unauthorized(new Response { Status = "Error", Message = "Invalid credentials!" });
            }

            var userRoles = await _userManager.GetRolesAsync(user);

            var authClaims = new List<Claim>
            {
                new Claim(ClaimTypes.Name, user.UserName ?? ""),
                new Claim(ClaimTypes.NameIdentifier, user.Id),
                new Claim("FullName", user.FullName ?? ""),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
            };

            foreach (var role in userRoles)
                authClaims.Add(new Claim(ClaimTypes.Role, role));

            var authSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_configuration["Jwt:Secret"]!)
            );

            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:ValidIssuer"],
                audience: _configuration["Jwt:ValidAudience"],
                expires: DateTime.UtcNow.AddHours(3),
                claims: authClaims,
                signingCredentials: new SigningCredentials(authSigningKey, SecurityAlgorithms.HmacSha256)
            );

            _logger.LogInformation("User {Email} logged in successfully with roles: {Roles}",
                model.Email, string.Join(",", userRoles));

            return Ok(new
            {
                username = user.UserName,
                fullName = user.FullName,  // include full name
                id = user.Id,              // include id for frontend match
                token = new JwtSecurityTokenHandler().WriteToken(token),
                expiration = token.ValidTo,
                roles = userRoles
            });

        }

        // ---------- Forgot Password ----------
        [HttpPost("forgot-password")]
        [AllowAnonymous]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordDto model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = await _userManager.FindByEmailAsync(model.Email);
            if (user == null)
            {
                _logger.LogWarning("Forgot password requested for non-existent email: {Email}", model.Email);
                return NotFound(new Response { Status = "Error", Message = "User not found!" });
            }

            var token = await _userManager.GeneratePasswordResetTokenAsync(user);
            _logger.LogInformation("Password reset token generated for {Email}", model.Email);

            return Ok(new
            {
                status = "Success",
                message = "Password reset token generated successfully. Use this token with /reset-password endpoint.",
                token = token
            });
        }

        // ---------- Reset Password ----------
        [HttpPost("reset-password")]
        [AllowAnonymous]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordDto model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = await _userManager.FindByEmailAsync(model.Email);
            if (user == null)
            {
                _logger.LogWarning("Reset password attempted for non-existent email: {Email}", model.Email);
                return NotFound(new Response { Status = "Error", Message = "User not found!" });
            }

            var result = await _userManager.ResetPasswordAsync(user, model.Token, model.NewPassword);
            if (!result.Succeeded)
            {
                var errors = string.Join(", ", result.Errors.Select(e => e.Description));
                _logger.LogError("Password reset failed for {Email}: {Errors}", model.Email, errors);
                return StatusCode(StatusCodes.Status500InternalServerError,
                    new Response { Status = "Error", Message = "Password reset failed: " + errors });
            }

            _logger.LogInformation("Password reset successful for {Email}", model.Email);
            return Ok(new Response { Status = "Success", Message = "Password has been reset successfully." });
        }

        // ---------- Update Profile ----------
        [HttpPut("profile")]
        [Authorize(Roles = "Admin,Seller,Customer")]
        public async Task<IActionResult> UpdateProfile([FromBody] UpdateUserDto dto)
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                if (string.IsNullOrEmpty(userId))
                    return Unauthorized(new { Message = "Invalid user identity" });

                var user = await _userManager.FindByIdAsync(userId);
                if (user == null)
                {
                    _logger.LogWarning("Profile update failed: User not found (Id={UserId})", userId);
                    return NotFound(new { Message = "User not found" });
                }

                if (!string.IsNullOrEmpty(dto.FullName)) user.FullName = dto.FullName;
                if (!string.IsNullOrEmpty(dto.SellerName)) user.SellerName = dto.SellerName;
                if (!string.IsNullOrEmpty(dto.Address)) user.Address = dto.Address;

                var result = await _userManager.UpdateAsync(user);
                if (!result.Succeeded)
                {
                    var errors = string.Join(", ", result.Errors.Select(e => e.Description));
                    _logger.LogError("Profile update failed for {Email}: {Errors}", user.Email, errors);
                    return StatusCode(500, new { Message = "Failed to update profile", Errors = errors });
                }

                _logger.LogInformation("Profile updated successfully for {Email}", user.Email);
                return Ok(new { Message = "Profile updated successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error while updating profile");
                return StatusCode(500, new { Message = "Error updating profile", Details = ex.Message });
            }
        }
        // ---------- Get Profile ----------
        [HttpGet("profile")]
        [Authorize(Roles = "Admin,Seller,Customer")]
        public async Task<IActionResult> GetProfile()
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                if (string.IsNullOrEmpty(userId))
                    return Unauthorized(new { Message = "Invalid user identity" });

                var user = await _userManager.FindByIdAsync(userId);
                if (user == null)
                {
                    _logger.LogWarning("Profile fetch failed: User not found (Id={UserId})", userId);
                    return NotFound(new { Message = "User not found" });
                }

                var roles = await _userManager.GetRolesAsync(user); // fetch roles

                // Use our new DTO so frontend also gets user.Id
                var profile = new UserProfileDto
                {
                    Id = user.Id,
                    Username = user.UserName,
                    FullName = user.FullName,
                    Email = user.Email,
                    Roles = roles.ToList()
                };

                return Ok(profile);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error while fetching profile");
                return StatusCode(500, new { Message = "Error fetching profile", Details = ex.Message });
            }
        }
        // GET: api/auth/users/search?name=John
        [HttpGet("users/search")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> SearchUsersByName([FromQuery] string name)
        {
            try
            {
                if (string.IsNullOrWhiteSpace(name))
                    return BadRequest(new { message = "Name parameter is required" });

                var allUsers = _userManager.Users.ToList();

                // Filter by FullName
                var users = allUsers
                    .Where(u => !string.IsNullOrEmpty(u.FullName) && u.FullName.Contains(name, StringComparison.OrdinalIgnoreCase))
                    .ToList();

                if (!users.Any())
                    return NotFound(new { message = "No users found with that name" });

                var userList = new List<object>();

                foreach (var user in users)
                {
                    var roles = await _userManager.GetRolesAsync(user);

                    userList.Add(new
                    {
                        Id = user.Id,
                        FullName = user.FullName,
                        Email = user.Email,
                        UserName = user.UserName,
                        Roles = roles.ToList(),
                        Address = user.Address,
                        SellerName = roles.Contains("Seller") ? user.SellerName : null
                    });
                }

                return Ok(userList);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error searching users", error = ex.Message });
            }
        }



        // ---------- Admin: Get User By Id ----------
        [HttpGet("user/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetUserById(string id)
        {
            var user = await _userManager.FindByIdAsync(id);
            if (user == null)
            {
                _logger.LogWarning("Admin tried fetching user by Id={Id} but not found", id);
                return NotFound(new { Message = "User not found" });
            }

            return Ok(new
            {
                user.Id,
                user.Email,
                user.FullName,
                user.SellerName,
                user.Address
            });
        }

        // GET: api/auth/all-users
        [HttpGet("all-users")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAllUsers()
        {
            try
            {
                var users = _userManager.Users.ToList(); // Get all users

                var userList = new List<object>();

                foreach (var user in users)
                {
                    var roles = await _userManager.GetRolesAsync(user);

                    userList.Add(new
                    {
                        Id = user.Id,
                        FullName = user.FullName,
                        Email = user.Email,
                        UserName = user.UserName,
                        Roles = roles.ToList(),
                        Address = user.Address,
                        SellerName = roles.Contains("Seller") ? user.SellerName : null
                    });
                }

                return Ok(userList);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error fetching users", error = ex.Message });
            }
        }

        // GET: api/auth/roles
        [HttpGet("roles")]
        [Authorize(Roles = "Admin")] // Only Admin can access
        public async Task<IActionResult> GetAllRoles()
        {
            try
            {
                var roles = await _roleManager.Roles
                    .Select(r => r.Name)
                    .ToListAsync();

                if (roles == null || !roles.Any())
                    return NotFound(new { Message = "No roles found" });

                return Ok(roles);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching roles");
                return StatusCode(500, new { Message = "Error fetching roles", Details = ex.Message });
            }
        }



        // ---------- Admin: Get User By Email ----------
        [HttpGet("user/by-email/{email}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetUserByEmail(string email)
        {
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null)
            {
                _logger.LogWarning("Admin tried fetching user by Email={Email} but not found", email);
                return NotFound(new { Message = "User not found" });
            }

            return Ok(new
            {
                user.Id,
                user.Email,
                user.FullName,
                user.SellerName,
                user.Address
            });
        }
    }
}
