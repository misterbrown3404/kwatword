import 'package:flutter/material.dart';
import 'package:kwatword/theme/app_colors.dart';
import 'package:kwatword/screens/splash_screen.dart';

void main() {
  runApp(const KwatWordApp());
}

class KwatWordApp extends StatelessWidget {
  const KwatWordApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'KwatWord',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: AppColors.primary,
          surface: AppColors.surface,
          onSurface: AppColors.onSurface,
        ),
        fontFamily: 'Manrope',
        textTheme: const TextTheme(
          displayLarge: TextStyle(fontFamily: 'PlusJakartaSans', fontWeight: FontWeight.w800),
          headlineLarge: TextStyle(fontFamily: 'PlusJakartaSans', fontWeight: FontWeight.w700),
          titleLarge: TextStyle(fontFamily: 'Manrope', fontWeight: FontWeight.w700),
        ),
      ),
      home: const SplashScreen(),
    );
  }
}
