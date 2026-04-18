import 'package:flutter/material.dart';
import 'package:kwatword/theme/app_colors.dart';

class TopAppBar extends StatelessWidget implements PreferredSizeWidget {
  final int coins;
  final VoidCallback onSettingsPressed;

  const TopAppBar({
    super.key,
    required this.coins,
    required this.onSettingsPressed,
  });

  @override
  Size get preferredSize => const Size.fromHeight(64);

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 64,
      padding: const EdgeInsets.symmetric(horizontal: 24),
      decoration: BoxDecoration(
        color: AppColors.surface.withOpacity(0.7),
        border: Border(bottom: BorderSide(color: Colors.black.withOpacity(0.05))),
      ),
      child: SafeArea(
        child: Row(
          children: [
            Container(
              width: 40,
              height: 40,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                border: Border.all(color: AppColors.primary, width: 2),
                image: const DecorationImage(
                  image: NetworkImage('https://lh3.googleusercontent.com/aida-public/AB6AXuCWQAwOoHYDoQtR6dUtBTospN6YBRm7fFjdlbY46NJoAv3fCisdQd-rb3njYkxPD4tGDfrcOdeZgMJYVDBTp2YBS3B2fqcBVvklc5_17XAYxyuOWPUYZyIOG5KIwuXN4Fm2aOvAfBJ0tboy-hDfNiSm6LmvpUm8RkrXU8CnF72TaPbrqS463XVZN3_yoskQ7n4WJgObnuRx5i4470lJoxXZBrA_TZJRElUsXIacwhjvismqgwBd9QveDDV0P_aSl_hbAUtOf-3ZexT8'),
                  fit: BoxFit.cover,
                ),
              ),
            ),
            const SizedBox(width: 12),
            const Text(
              'KwatWord',
              style: TextStyle(
                fontFamily: 'PlusJakartaSans',
                fontSize: 20,
                fontWeight: FontWeight.w900,
                color: AppColors.primary,
              ),
            ),
            const Spacer(),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              decoration: BoxDecoration(
                color: AppColors.surfaceLow,
                borderRadius: BorderRadius.circular(20),
              ),
              child: Row(
                children: [
                  const Icon(Icons.monetization_on, color: AppColors.secondary, size: 16),
                  const SizedBox(width: 4),
                  Text(
                    coins.toString().replaceAllMapped(RegExp(r'(\d{1,3})(?=(\d{3})+(?!\d))'), (Match m) => '${m[1]},'),
                    style: const TextStyle(fontWeight: FontWeight.bold),
                  ),
                ],
              ),
            ),
            const SizedBox(width: 16),
            IconButton(
              icon: const Icon(Icons.settings, color: AppColors.primary),
              onPressed: onSettingsPressed,
            ),
          ],
        ),
      ),
    );
  }
}
