import 'package:flutter/material.dart';

import 'package:Spenalyze/models/user.model.dart';
import 'package:Spenalyze/services/account_service.dart';
import 'package:Spenalyze/services/biometric_preference_service.dart';
import 'package:Spenalyze/services/biometric_service.dart';
import 'package:Spenalyze/services/token_service.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {
  final AccountService _accountService = AccountService();

  @override
  void initState() {
    super.initState();
    _initialize();
  }

  Future<void> _initialize() async {
    final token = await TokenStorage.getToken();

    if (token == null || token.isEmpty) {
      _goLogin();
      return;
    }

    final biometricEnabled =
        await BiometricPreferenceService.isEnabled();

    if (biometricEnabled) {
      final success =
          await BiometricService.instance.authenticate();

      if (!success) {
        _goLogin();
        return;
      }
    }

    try {
      final UserModel user = await _accountService.me();

      if (!mounted) return;

      Navigator.pushReplacementNamed(
        context,
        '/dashboard',
        arguments: user,
      );
    } catch (_) {
      await TokenStorage.clearToken();

      _goLogin();
    }
  }

  void _goLogin() {
    if (!mounted) return;

    Navigator.pushReplacementNamed(
      context,
      '/',
    );
  }

  @override
  Widget build(BuildContext context) {
    return const Scaffold(
      body: Center(
        child: CircularProgressIndicator(),
      ),
    );
  }
}