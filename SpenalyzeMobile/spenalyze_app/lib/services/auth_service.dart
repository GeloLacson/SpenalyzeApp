import 'package:Spenalyze/models/user.model.dart';
import 'package:Spenalyze/services/base_service.dart';
import 'package:Spenalyze/services/token_service.dart';

class AuthService {
  final BaseService baseService = BaseService();

  Future<UserModel> login({
    required String username,
    required String password,
  }) async {
    try {
      final response = await baseService.executeQuery<UserModel>(
        method: 'post',
        endpoint: 'account/login',
        requiresAuth: false,
        requestBody: {
          'strUsername': username,
          'strPassword': password,
        },
        parser: UserModel.fromJson,
      );

      if (response.statusCode != 200) {
        throw Exception(response.message);
      }

      final token = response.data.strToken;

      if (token == null) {
        throw Exception('Session token is invalid.');
      }

      await TokenStorage.saveToken(token);

      return response.data;
    } catch (e) {
      throw Exception(e.toString());
    }
  }

  Future<void> logout() async {
    await TokenStorage.clearToken();
  }
}