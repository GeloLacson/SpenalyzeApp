using Spenalyze.Model;

namespace Spenalyze.BusinessLayer
{
    public class AccountBl : IAccountBl
    {
        private readonly IAccountRepository _userRepository;
        private readonly JwtService _jwtService;

        public AccountBl(IAccountRepository userRepository, JwtService jwtService)
        {
            _userRepository = userRepository;
            _jwtService = jwtService;
        }

        public async Task<UserDto> RegisterAsync(RegisterDto registerDto)
        {
            string salt;
            var passwordHash = PasswordHasher.HashPassword(registerDto.strPassword, out salt);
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
            var user = await _userRepository.GetByUsernameAsync(loginDto.strUsername);

            if (user == null || !PasswordHasher.VerifyPassword(loginDto.strPassword, user.strPasswordHash, user.strPasswordSalt))
            {
                throw new UnauthorizedAccessException("Invalid credentials");
            }

            return new UserDto
            {
                strToken = _jwtService.GenerateToken(user),
                strUsername = loginDto.strUsername,
                strFirstname = user.tblUser.strFirstname,
                strLastname = user.tblUser.strLastname,
                guiUserId = user.guiUserId,
                dtmCreatedDate = user.tblUser.dtmCreatedDate
            };
        }

        public async Task<UserDto> AuthenticateAsync(string token)
        {
            var userGuid = _jwtService.GetAuthenticatedUser(token);
            if (userGuid == Guid.Empty)
            {
                throw new UnauthorizedAccessException("Invalid user");
            }

            var user = await _userRepository.GetUserByGuid(userGuid);

            return new UserDto
            {
                guiUserId = user.guiUserId,
                strFirstname = user.strFirstname,
                strLastname = user.strLastname,
                strUsername = user.tblUserCredentials.strUsername,
                strToken = token
            };
        }

        public async Task<CutoffDto> AddCutOff(CutoffDto cutoff, Guid guiUserId)
        {
            try
            {
                var tblUserCutoff = new tblUserCutoff
                {
                    dtmCreatedDate = DateTime.Now,
                    int1stCutoffDay = cutoff.int1stCutoffDay,
                    int2ndCutoffDay = cutoff.int2ndCutOffDay,
                    guiUserId = guiUserId
                };
                await _userRepository.AddUserCutoff(tblUserCutoff);
                return cutoff;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

    }
}
