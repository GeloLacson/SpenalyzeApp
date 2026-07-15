import 'package:Spenalyze/screens/splash_screen.dart';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'package:Spenalyze/screens/login_screen.dart';
import 'package:Spenalyze/screens/dashboard_screen.dart';
import 'package:Spenalyze/screens/settings/settings_screen.dart';
import 'package:Spenalyze/screens/category/category_screen.dart';

void main() {
  runApp(const SpenalyzeApp());
}

class SpenalyzeApp extends StatelessWidget {
  const SpenalyzeApp({super.key});

  @override
  Widget build(BuildContext context) {
    const Color moneyGreen = Color(0xFF7CB342);
    const Color terracotta = Color(0xFFC47E58);
    const Color deepCharcoal = Color(0xFF1F1F1F);
    const Color softBeige = Color(0xFFF5EDE0);

    final ThemeData theme = ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: moneyGreen,
        primary: moneyGreen,
        secondary: terracotta,
        surface: softBeige,
        brightness: Brightness.light,
      ),
      textTheme: GoogleFonts.robotoTextTheme().apply(
        bodyColor: deepCharcoal,
        displayColor: deepCharcoal,
      ),
      inputDecorationTheme: InputDecorationTheme(
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
        filled: true,
        fillColor: Colors.white,
        contentPadding: const EdgeInsets.symmetric(
          vertical: 14,
          horizontal: 16,
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: moneyGreen,
          foregroundColor: Colors.white,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
          ),
          padding: const EdgeInsets.symmetric(vertical: 14, horizontal: 24),
        ),
      ),
    );

    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Spenalyze',
      theme: theme,
      initialRoute: '/splash',
      routes: {
        '/': (_) => const LoginScreen(),
        '/splash': (_) => const SplashScreen(),
        '/dashboard': (_) => const DashboardScreen(),
        '/settings': (_) => const SettingsScreen(),
        '/categories': (context) => const CategoryScreen(),
      },
    );
  }
}
