import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:Spenalyze/models/api.model.dart';
import 'package:Spenalyze/services/token_service.dart';

class BaseService {
  final String apiUrl = 'http://10.0.2.2:5062/api/';

  Future<ApiResponse<T>> executeQuery<T>({
    required String method,
    required String endpoint,
     bool requiresAuth = true,
    Map<String, dynamic>? requestBody,
    Map<String, dynamic>? filter,
    required T Function(Map<String, dynamic>) parser,

  }) async {
    final url = Uri.parse("$apiUrl$endpoint").replace(queryParameters: filter);

    String? token = await TokenStorage.getToken();

    final headers = {
      "Content-Type": "application/json",
      "Keep-Alive": "timeout=5, max=1"
    };

    if (requiresAuth) {
      final token = await TokenStorage.getToken();

      if (token != null && token.isNotEmpty) {
        headers["Authorization"] = "Bearer $token";
      }
    }

    http.Response response;

    try {
      switch (method.toLowerCase()) {
        case "post":
          response = await http.post(
            url,
            headers: headers,
            body: requestBody != null ? jsonEncode(requestBody) : null,
          );
          break;

        case "put":
          response = await http.put(
            url,
            headers: headers,
            body: requestBody != null ? jsonEncode(requestBody) : null,
          );
          break;

        case "delete":
          response = await http.delete(
            url,
            headers: headers,
          );
          break;

        case "get":
        default:
          response = await http.get(url, headers: headers);
      }

      final decoded = jsonDecode(response.body);

      return ApiResponse<T>.fromJson(decoded, parser);
    } catch (e) {
      throw Exception("Network error: $e");
    }
  }
}
