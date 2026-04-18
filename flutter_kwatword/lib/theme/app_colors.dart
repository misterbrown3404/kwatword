import { Color } from 'flutter/material.dart';

class AppColors {
  static const primary = Color(0xFF00675B);
  static const primaryDim = Color(0xFF005A4F);
  static const primaryFixed = Color(0xFF91EEDC);
  static const primaryContainer = Color(0xFF91EEDC);
  static const onPrimary = Color(0xFFC1FFF2);
  
  static const secondary = Color(0xFF765600);
  static const secondaryFixed = Color(0xFFFFCA52);
  static const secondaryContainer = Color(0xFFFFCA52);
  static const onSecondary = Color(0xFFFFF1DB);
  
  static const tertiary = Color(0xFF006B1B);
  static const tertiaryContainer = Color(0xFF91F78E);
  
  static const surface = Color(0xFFF8F6F1);
  static const surfaceLow = Color(0xFFF2F1EB);
  static const surfaceHighest = Color(0xFFDEDDD7);
  static const onSurface = Color(0xFF2E2F2C);
  static const onSurfaceVariant = Color(0xFF5C5C58);
  
  static const error = Color(0xFFB31B25);
  
  static const kineticGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [primary, primaryFixed],
  );
}
