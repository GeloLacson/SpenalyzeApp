import 'package:Spenalyze/models/user.model.dart';
import 'package:Spenalyze/services/base_service.dart';
import 'package:Spenalyze/services/token_service.dart';

class AuthService {
  final baseService = BaseService();

  Future<UserData> login({
    required String username,
    required String password,
  }) async {
    try {
      final response = await baseService.executeQuery<UserData>(
        method: 'post',
        endpoint: 'account/login',
        requiresAuth: false,
        requestBody: {"strUsername": username, "strPassword": password},
        parser: (json) => UserData.fromJson(json),
      );

      if (response.statusCode == 200) {
        final token = response.data.user.strToken ?? '';
        if (!token.isEmpty) {
          await TokenStorage.saveToken(token);
          return response.data;
        } else {
          throw Exception('Session token invalid. Please login again');
        }
      } else {
        throw Exception(
          'Login failed (status: ${response.statusCode}) - ${response.message}',
        );
      }
    } catch (e) {
      throw Exception(e);
    }
  }

  Future<void> logout() async {
    TokenStorage.clearToken();
  }
}
