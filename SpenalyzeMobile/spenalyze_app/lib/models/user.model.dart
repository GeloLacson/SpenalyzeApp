class UserModel {
  final String? strUsername;
  final String? strToken;
  final String? strFirstname;
  final String? strLastname;
  final String? strEmail;
  final String? guiUserId;

  UserModel({
    this.strUsername,
    this.strToken,
    this.strFirstname,
    this.strLastname,
    this.strEmail,
    this.guiUserId,
  });

  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      strUsername: json['strUsername'],
      strToken: json['strToken'],
      strFirstname: json['strFirstname'],
      strLastname: json['strLastname'],
      strEmail: json['strEmail'],
      guiUserId: json['guiUserId'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'strUsername': strUsername,
      'strToken': strToken,
      'strFirstname': strFirstname,
      'strLastname': strLastname,
      'strEmail': strEmail,
      'guiUserId': guiUserId,
    };
  }
}

class CutoffModel {
  final int intFirstCutOff;
  final int intSecondCutOff;
  final String? dtmDateCreated;

  CutoffModel({
    required this.intFirstCutOff,
    required this.intSecondCutOff,
    this.dtmDateCreated,
  });

  factory CutoffModel.fromJson(Map<String, dynamic> json) {
    return CutoffModel(
      intFirstCutOff: json['intFirstCutOff'],
      intSecondCutOff: json['intSecondCutOff'],
      dtmDateCreated: json['dtmDateCreated'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'intFirstCutOff': intFirstCutOff,
      'intSecondCutOff': intSecondCutOff,
      'dtmDateCreated': dtmDateCreated,
    };
  }
}

class UserData {
  final UserModel user;
  final CutoffModel cutoff;

  UserData({required this.user, required this.cutoff});

  factory UserData.fromJson(Map<String, dynamic> json) {
    return UserData(
      user: UserModel.fromJson(json['user']),
      cutoff: CutoffModel.fromJson(json['cutoff']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'user': user.toJson(),
      'cutoff': cutoff.toJson(),
    };
  }
}
