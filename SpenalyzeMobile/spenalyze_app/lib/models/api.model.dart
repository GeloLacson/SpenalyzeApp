class ApiResponse<T> {
  final int statusCode;
  final bool success;
  final String message;
  final T data;
  final String timestamp;

  ApiResponse({
    required this.statusCode,
    required this.success,
    required this.message,
    required this.data,
    required this.timestamp,
  });

  factory ApiResponse.fromJson(
    Map<String, dynamic> json,
    T Function(Map<String, dynamic>) parseData,
  ) {
    return ApiResponse(
      statusCode: json['StatusCode'],
      success: json['Success'],
      message: json['Message'],
      data: parseData(json['Data']),
      timestamp: json['Timestamp'],
    );
  }
}
