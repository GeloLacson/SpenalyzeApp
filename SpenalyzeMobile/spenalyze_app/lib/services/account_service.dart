import 'package:Spenalyze/models/user.model.dart';
import 'package:Spenalyze/services/base_service.dart';

class AccountService {
  final BaseService baseService = BaseService();

  Future<UserModel> me() async {
    try {
      final response = await baseService.executeQuery<UserModel>(
        method: 'get',
        endpoint: 'account/me',
        parser: UserModel.fromJson,
      );

      if (!response.success) {
        throw Exception(response.message);
      }

      return response.data;
    } catch (e) {
      throw Exception(e.toString());
    }
  }

  Future<UserModel> update(UserModel user) async {
    try {
      final response = await baseService.executeQuery<UserModel>(
        method: 'put',
        endpoint: 'account/me',
        requestBody: {
          'strFirstname': user.strFirstname,
          'strLastname': user.strLastname,
          'strEmail': user.strEmail,
        },
        parser: UserModel.fromJson,
      );

      if (!response.success) {
        throw Exception(response.message);
      }

      return response.data;
    } catch (e) {
      throw Exception(e.toString());
    }
  }
}