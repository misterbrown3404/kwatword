import 'package:flutter/material.dart';
import 'package:kwatword/theme/app_colors.dart';
import 'package:kwatword/screens/lobby_screen.dart';

class LoginScreen extends StatelessWidget {
  const LoginScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Stack(
        children: [
          Positioned(
            top: -100,
            right: -100,
            child: Container(
              width: 400,
              height: 400,
              decoration: BoxDecoration(
                color: AppColors.primaryContainer.withOpacity(0.3),
                shape: BoxShape.circle,
              ),
            ),
          ),
          Center(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24),
              child: Column(
                mainAxisAlignment: MainAxisSize.min,
                children: [
                  Container(
                    width: 80,
                    height: 80,
                    decoration: BoxDecoration(
                      color: AppColors.primary,
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: const Icon(Icons.login, color:Colors.white, size: 40),
                  ),
                  const SizedBox(height: 24),
                  const Text(
                    'Join the Arena!',
                    style: TextStyle(fontSize: 32, fontWeight: FontWeight.w800, color: AppColors.primary),
                  ),
                  const Text('The ultimate word-battle experience.'),
                  const SizedBox(height: 40),
                  _buildButton(
                    context, 
                    'Continue with Mobile Money', 
                    AppColors.secondaryFixed, 
                    Icons.smartphone,
                    isPriority: true
                  ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Expanded(child: Divider(color: Colors.black12)),
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        child: Text('OR', style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold)),
                      ),
                      Expanded(child: Divider(color: Colors.black12)),
                    ],
                  ),
                  const SizedBox(height: 16),
                  _buildButton(context, 'Sign in with Google', Colors.white, Icons.account_circle, border: true),
                  const SizedBox(height: 16),
                  _buildButton(context, 'Play as Guest', Colors.transparent, Icons.person_outline, primary: true),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildButton(BuildContext context, String label, Color color, IconData icon, {bool isPriority = false, bool border = false, bool primary = false}) {
    return InkWell(
      onTap: () => Navigator.pushReplacement(context, MaterialPageRoute(builder: (context) => const LobbyScreen())),
      child: Container(
        height: 56,
        decoration: BoxDecoration(
          color: color,
          borderRadius: BorderRadius.circular(16),
          border: border ? Border.all(color: Colors.black12) : (primary ? Border.all(color: AppColors.primary.withOpacity(0.2), width: 2) : null),
        ),
        child: Stack(
          alignment: Alignment.center,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(icon, color: primary ? AppColors.primary : (color == Colors.white ? Colors.black : Colors.black87)),
                const SizedBox(width: 12),
                Text(
                  label,
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    color: primary ? AppColors.primary : (color == Colors.white ? Colors.black : Colors.black87),
                  ),
                ),
              ],
            ),
            if (isPriority)
              Positioned(
                top: -8,
                right: 8,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                  decoration: BoxDecoration(color: AppColors.tertiary, borderRadius: BorderRadius.circular(10)),
                  child: const Text('LOCAL PRIORITY', style: TextStyle(color: Colors.white, fontSize: 8, fontWeight: FontWeight.bold)),
                ),
              ),
          ],
        ),
      ),
    );
  }
}
