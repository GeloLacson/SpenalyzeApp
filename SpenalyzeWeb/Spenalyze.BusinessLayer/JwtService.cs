using Microsoft.IdentityModel.Tokens;
using Spenalyze.Model;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;

namespace Spenalyze.BusinessLayer
{
    public class JwtService
    {
        private readonly string _secretKey;
        private readonly string _issuer;
        private readonly string _audience;

        public JwtService(string secretKey, string issuer, string audience)
        {
            _secretKey = secretKey;
            _issuer = issuer;
            _audience = audience;
        }

        public string GenerateToken(tblUserCredentials user)
        {
            var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_secretKey));
            var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);
            var claims = new[] { 
                new Claim(ClaimTypes.NameIdentifier, user.guiUserId.ToString()), 
                new Claim(ClaimTypes.Name, $"{user.tblUser.strFirstname.ToString()} {user.tblUser.strLastname.ToString()}") 
                //new Claim(ClaimTypes.Role, ) --User Roles to be defined here
            };

            var token = new JwtSecurityToken(_issuer, _audience, claims,
                expires: DateTime.Now.AddHours(1), signingCredentials: credentials);

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        private ClaimsPrincipal getClaimsFromToken(string token)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(_secretKey);

            try
            {
                var principal = tokenHandler.ValidateToken(token, new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidIssuer = _issuer,
                    ValidAudience = _audience,
                    IssuerSigningKey = new SymmetricSecurityKey(key)
                }, out var validatedToken);

                return principal;
            }
            catch (SecurityTokenExpiredException)
            {
                throw new UnauthorizedAccessException("Token has expired.");
            }
            catch (Exception ex)
            {
                throw new UnauthorizedAccessException("Token validation failed.", ex);
            }
        }

        public Guid GetAuthenticatedUser(string token)
        {
            var claimsPrincipal = getClaimsFromToken(token);
            var userGuidClaim = claimsPrincipal.FindFirst(ClaimTypes.NameIdentifier);
            return (userGuidClaim != null) ? Guid.Parse(userGuidClaim?.Value) : Guid.Empty;
        }
    }
}
