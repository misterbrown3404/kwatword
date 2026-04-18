import 'package:flutter/material.dart';
import 'package:kwatword/theme/app_colors.dart';
import 'package:kwatword/widgets/top_bar.dart';
import 'package:kwatword/widgets/bottom_nav.dart';

class ShopScreen extends StatelessWidget {
  const ShopScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: TopAppBar(coins: 1240, onSettingsPressed: () {}),
      body: CustomScrollView(
        slivers: [
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('KWAT SHOP', style: TextStyle(fontSize: 32, fontWeight: FontWeight.w900, fontFamily: 'PlusJakartaSans')),
                  const Text('Customize your arena experience'),
                  const SizedBox(height: 24),
                  _promoBanner(),
                  const SizedBox(height: 32),
                  const Text('AVATAR ITEMS', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, letterSpacing: 2)),
                ],
              ),
            ),
          ),
          SliverPadding(
            padding: const EdgeInsets.symmetric(horizontal: 24),
            sliver: SliverGrid(
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2, mainAxisSpacing: 16, crossAxisSpacing: 16, childAspectRatio: 0.8),
              delegate: SliverChildListDelegate([
                _shopItem('Gold Border', '500', Icons.stars, AppColors.secondaryFixed),
                _shopItem('Teal Aura', '850', Icons.shield, AppColors.primaryFixed),
                _shopItem('Chat Pack 1', '120', Icons.message, AppColors.surfaceHighest),
                _shopItem('Energy Refill', '200', Icons.bolt, AppColors.tertiaryContainer),
              ]),
            ),
          ),
          const SliverToBoxAdapter(child: SizedBox(height: 100)),
        ],
      ),
      bottomNavigationBar: BottomNavBar(currentIndex: 1, onTap: (i) {}),
    );
  }

  Widget _promoBanner() => Container(padding: const EdgeInsets.all(24), decoration: BoxDecoration(gradient: AppColors.kineticGradient, borderRadius: BorderRadius.circular(24)), child: const Row(children: [Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('LOCKED ITEM', style: TextStyle(color: Colors.white54, fontSize: 10, fontWeight: FontWeight.bold)), Text('LEGENDARY FRAME', style: TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w900)), Text('Available after Lvl 25', style: TextStyle(color: AppColors.secondaryFixed, fontSize: 12))])), Icon(Icons.lock_clock, color: Colors.white38, size: 48)]));

  Widget _shopItem(String name, String price, IconData icon, Color color) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(24), border: Border.all(color: Colors.black.withOpacity(0.05))),
      child: Column(
        children: [
          Expanded(child: Container(width: double.infinity, decoration: BoxDecoration(color: color.withOpacity(0.1), borderRadius: BorderRadius.circular(16)), child: Icon(icon, color: color, size: 40))),
          const SizedBox(height: 12),
          Text(name, style: const TextStyle(fontWeight: FontWeight.bold), textAlign: TextAlign.center),
          const SizedBox(height: 8),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
            decoration: BoxDecoration(color: AppColors.surfaceLow, borderRadius: BorderRadius.circular(12)),
            child: Row(mainAxisSize: MainAxisSize.min, children: [const Icon(Icons.monetization_on, size: 12, color: AppColors.secondary), const SizedBox(width: 4), Text(price, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold))]),
          ),
        ],
      ),
    );
  }
}
