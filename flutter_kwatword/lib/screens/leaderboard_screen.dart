import 'package:flutter/material.dart';
import 'package:kwatword/theme/app_colors.dart';
import 'package:kwatword/widgets/top_bar.dart';
import 'package:kwatword/widgets/bottom_nav.dart';

class LeaderboardScreen extends StatelessWidget {
  const LeaderboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: TopAppBar(coins: 1240, onSettingsPressed: () {}),
      body: Stack(
        children: [
          ListView(
            padding: const EdgeInsets.all(24),
            children: [
              _buildToggles(),
              const SizedBox(height: 48),
              _buildPodium(),
              const SizedBox(height: 32),
              _listItem(4, 'Nala_Duala', '11,405', 'Legend'),
              _listItem(5, 'Lagos_Wordy', '10,920', 'Master'),
              const SizedBox(height: 100),
            ],
          ),
          _buildMyRank(),
        ],
      ),
      bottomNavigationBar: BottomNavBar(currentIndex: 2, onTap: (i) {}),
    );
  }

  Widget _buildToggles() {
    return Center(
      child: Container(
        padding: const EdgeInsets.all(4),
        decoration: BoxDecoration(color: AppColors.surfaceLow, borderRadius: BorderRadius.circular(30)),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            _toggleBtn('Global', true),
            _toggleBtn('Local', false),
          ],
        ),
      ),
    );
  }

  Widget _toggleBtn(String label, bool active) => Container(padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 10), decoration: BoxDecoration(color: active ? AppColors.secondaryFixed : Colors.transparent, borderRadius: BorderRadius.circular(20)), child: Text(label, style: TextStyle(fontWeight: FontWeight.bold, color: active ? AppColors.onSurface : AppColors.onSurfaceVariant)));

  Widget _buildPodium() {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        _podiumUser('Zizou', '2', 120, Colors.black12),
        const SizedBox(width: 12),
        _podiumUser('Sensei', '1', 160, AppColors.primary),
        const SizedBox(width: 12),
        _podiumUser('Mboa', '3', 100, Colors.black12),
      ],
    );
  }

  Widget _podiumUser(String name, String rank, double size, Color color) {
    return Column(
      children: [
        Stack(
          alignment: Alignment.bottomCenter,
          children: [
            Container(width: size, height: size, decoration: BoxDecoration(color: color.withOpacity(0.1), borderRadius: BorderRadius.circular(24), border: Border.all(color: color, width: 2))),
            Container(padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4), decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(20)), child: Text(rank, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold))),
          ],
        ),
        const SizedBox(height: 8),
        Text(name, style: const TextStyle(fontWeight: FontWeight.bold)),
      ],
    );
  }

  Widget _listItem(int r, String n, String p, String l) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(20)),
      child: Row(
        children: [
          Text('$r', style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.black26)),
          const SizedBox(width: 16),
          const CircleAvatar(radius: 20),
          const SizedBox(width: 12),
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(n, style: const TextStyle(fontWeight: FontWeight.bold)), Text(l, style: const TextStyle(fontSize: 10))])),
          Text(p, style: const TextStyle(color: AppColors.primary, fontWeight: FontWeight.bold)),
        ],
      ),
    );
  }

  Widget _buildMyRank() {
    return Positioned(bottom: 16, left: 16, right: 16, child: Container(padding: const EdgeInsets.all(16), decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(24)), child: const Row(children: [CircleAvatar(radius: 16), SizedBox(width: 12), Expanded(child: Text('You (Amara_Kwat)', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold))), Text('4,680 PT', style: TextStyle(color: AppColors.secondaryFixed, fontWeight: FontWeight.bold))])));
  }
}
