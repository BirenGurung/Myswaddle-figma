import 'package:flutter/material.dart';

class AppColors {
  static const Color primaryMain = Color(0xFF0766F1);
  static const Color primaryLight = Color(0xFFE8F2FF);
  static const Color accentMagenta = Color(0xFFC654D8);
  static const Color neutralGray900 = Color(0xFF171717);
  static const Color neutralGray700 = Color(0xFF525252);
  static const Color neutralGray500 = Color(0xFF848484);
  static const Color neutralWhite = Color(0xFFFFFFFF);
  static const Color backgroundLight = Color(0xFFF0F4F8);
  static const Color success = Color(0xFF10B981);
  static const Color warning = Color(0xFFF59E0B);
}

class AppTheme {
  static ThemeData build() {
    return ThemeData(
      useMaterial3: true,
      scaffoldBackgroundColor: AppColors.backgroundLight,
      colorScheme: ColorScheme.fromSeed(seedColor: AppColors.primaryMain),
      textTheme: const TextTheme(
        headlineMedium: TextStyle(
          fontFamily: 'Varela Round',
          fontWeight: FontWeight.w600,
          fontSize: 24,
          color: AppColors.neutralGray900,
        ),
        titleMedium: TextStyle(
          fontFamily: 'Varela Round',
          fontSize: 18,
          fontWeight: FontWeight.w500,
        ),
        bodyMedium: TextStyle(
          fontFamily: 'Varela',
          fontSize: 15,
          color: AppColors.neutralGray700,
        ),
      ),
    );
  }
}
