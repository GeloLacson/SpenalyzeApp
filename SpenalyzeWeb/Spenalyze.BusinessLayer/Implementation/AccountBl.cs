using Spenalyze.Model;

namespace Spenalyze.BusinessLayer
{
    public class AccountBl : IAccountBl
    {
        private readonly IAccountRepository _userRepository;
        private readonly JwtService _jwtService;

        public AccountBl(
            IAccountRepository userRepository,
            JwtService jwtService)
        {
            _userRepository = userRepository;
            _jwtService = jwtService;
        }

        public async Task<UserDto> RegisterAsync(RegisterDto registerDto)
        {
            if (registerDto == null)
                throw new ArgumentNullException(nameof(registerDto));

            string salt;

            var passwordHash = PasswordHasher.HashPassword(
                registerDto.strPassword,
                out salt);

            var user = new tblUser
            {
                guiUserId = Guid.NewGuid(),
                strFirstname = registerDto.strFirstName,
                strLastname = registerDto.strLastName,
                strEmail = registerDto.strEmail,
                dtmCreatedDate = DateTime.Now
            };

            var userCredentials = new tblUserCredentials
            {
                guiUserId = user.guiUserId,
                strUsername = registerDto.strUsername,
                strPasswordHash = passwordHash,
                strPasswordSalt = salt
            };

            await _userRepository.AddUserAsync(user);
            await _userRepository.AddUserCredentialsAsync(userCredentials);
            await _userRepository.SaveAsync();

            return new UserDto
            {
                guiUserId = user.guiUserId,
                strFirstname = user.strFirstname,
                strLastname = user.strLastname,
                strUsername = userCredentials.strUsername
            };
        }

        public async Task<UserDto> LoginAsync(LoginDto loginDto)
        {
            if (loginDto == null)
                throw new ArgumentNullException(nameof(loginDto));

            var user = await _userRepository.GetByUsernameAsync(loginDto.strUsername);

            if (user == null)
                throw new UnauthorizedAccessException("Invalid username or password.");

            if (!PasswordHasher.VerifyPassword(
                    loginDto.strPassword,
                    user.strPasswordHash,
                    user.strPasswordSalt))
            {
                throw new UnauthorizedAccessException("Invalid username or password.");
            }

            return new UserDto
            {
                strToken = _jwtService.GenerateToken(user),
                strUsername = user.strUsername,
                strFirstname = user.tblUser.strFirstname,
                strLastname = user.tblUser.strLastname,
                guiUserId = user.guiUserId,
                dtmCreatedDate = user.tblUser.dtmCreatedDate,
                strEmail = user.tblUser.strEmail
            };
        }

        public async Task<UserDto> AuthenticateAsync(string token)
        {
            if (string.IsNullOrWhiteSpace(token))
                throw new UnauthorizedAccessException("Invalid token.");

            var userGuid = _jwtService.GetAuthenticatedUser(token);

            if (userGuid == Guid.Empty)
                throw new UnauthorizedAccessException("Invalid token.");

            var user = await _userRepository.GetUserByGuid(userGuid);

            if (user == null)
                throw new KeyNotFoundException("User not found.");

            return new UserDto
            {
                guiUserId = user.guiUserId,
                strFirstname = user.strFirstname,
                strLastname = user.strLastname,
                strUsername = user.tblUserCredentials?.strUsername,
                strEmail = user.strEmail,
                strToken = token
            };
        }

        public async Task<UserDto> UpdateUserInfo(UserDto dto)
        {
            if (dto == null)
                throw new ArgumentNullException(nameof(dto));

            var user = await _userRepository.GetUserByGuid(dto.guiUserId);

            if (user == null)
                throw new KeyNotFoundException("User not found.");

            user.strFirstname = dto.strFirstname;
            user.strLastname = dto.strLastname;
            user.strEmail = dto.strEmail;

            await _userRepository.SaveAsync();

            return new UserDto
            {
                guiUserId = user.guiUserId,
                strFirstname = user.strFirstname,
                strLastname = user.strLastname,
                strEmail = user.strEmail,
                strUsername = user.tblUserCredentials?.strUsername
            };
        }
    }
}