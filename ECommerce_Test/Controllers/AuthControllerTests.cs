using E_Commerce.Authentication;
using E_Commerce.Controllers;
using E_Commerce.DTOs;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Moq;
using NUnit.Framework;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace E_Commerce.Tests.Controllers
{
    [TestFixture]
    public class AuthControllerTests
    {
        private Mock<UserManager<ApplicationUser>> _mockUserManager;
        private Mock<RoleManager<IdentityRole>> _mockRoleManager;
        private Mock<IConfiguration> _mockConfig;
        private Mock<ILogger<AuthController>> _mockLogger;
        private AuthController _controller;

        [SetUp]
        public void Setup()
        {
            // Mock dependencies
            var userStore = new Mock<IUserStore<ApplicationUser>>();
            var roleStore = new Mock<IRoleStore<IdentityRole>>();

            _mockUserManager = new Mock<UserManager<ApplicationUser>>(
                userStore.Object, null, null, null, null, null, null, null, null);

            _mockRoleManager = new Mock<RoleManager<IdentityRole>>(
                roleStore.Object, null, null, null, null);

            _mockConfig = new Mock<IConfiguration>();
            _mockLogger = new Mock<ILogger<AuthController>>();

            _controller = new AuthController(
                _mockUserManager.Object,
                _mockRoleManager.Object,
                _mockConfig.Object,
                _mockLogger.Object
            );
        }

        [Test]
        public async Task Register_ShouldReturnConflict_WhenUserAlreadyExists()
        {
            // Arrange
            var registerModel = new RegisterModel
            {
                Email = "test@example.com",
                Password = "Password123!",
                Role = "Customer"
            };

            var existingUser = new ApplicationUser { Email = "test@example.com" };

            _mockUserManager
                .Setup(u => u.FindByEmailAsync(registerModel.Email))
                .ReturnsAsync(existingUser);

            // Act
            var result = await _controller.Register(registerModel);

            // Assert
            Assert.IsInstanceOf<ObjectResult>(result);
            var objResult = result as ObjectResult;
            Assert.AreEqual(409, objResult?.StatusCode);
        }

        [Test]
        public async Task Login_ShouldReturnUnauthorized_WhenInvalidCredentials()
        {
            // Arrange
            var loginModel = new LoginModel { Email = "fake@user.com", Password = "wrong" };

            _mockUserManager
                .Setup(u => u.FindByEmailAsync(loginModel.Email))
                .ReturnsAsync((ApplicationUser)null);

            // Act
            var result = await _controller.Login(loginModel);

            // Assert
            Assert.IsInstanceOf<UnauthorizedObjectResult>(result);
        }

        [Test]
        public async Task ForgotPassword_ShouldReturnNotFound_WhenUserDoesNotExist()
        {
            // Arrange
            var model = new ForgotPasswordDto { Email = "missing@user.com" };

            _mockUserManager
                .Setup(u => u.FindByEmailAsync(model.Email))
                .ReturnsAsync((ApplicationUser)null);

            // Act
            var result = await _controller.ForgotPassword(model);

            // Assert
            Assert.IsInstanceOf<NotFoundObjectResult>(result);
        }
    }
}
