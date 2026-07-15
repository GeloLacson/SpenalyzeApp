class UserModel {
  final String guiUserId;
  final String strFirstname;
  final String strLastname;
  final String strUsername;
  final String strEmail;
  final String? strToken;
  final DateTime dtmCreatedDate;

  UserModel({
    required this.guiUserId,
    required this.strFirstname,
    required this.strLastname,
    required this.strUsername,
    required this.strEmail,
    required this.strToken,
    required this.dtmCreatedDate,
  });

  factory UserModel.fromJson(dynamic json) {
    return UserModel(
      guiUserId: json['guiUserId'],
      strFirstname: json['strFirstname'],
      strLastname: json['strLastname'],
      strUsername: json['strUsername'],
      strEmail: json['strEmail'],
      strToken: json['strToken'] as String?,
      dtmCreatedDate: DateTime.parse(json['dtmCreatedDate']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'guiUserId': guiUserId,
      'strFirstname': strFirstname,
      'strLastname': strLastname,
      'strUsername': strUsername,
      'strEmail': strEmail,
      'strToken': strToken,
      'dtmCreatedDate': dtmCreatedDate.toIso8601String(),
    };
  }
}