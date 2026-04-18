import 'package:flutter/material.dart';
import 'package:kwatword/theme/app_colors.dart';
import 'package:kwatword/widgets/top_bar.dart';
import 'package:kwatword/widgets/bottom_nav.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: TopAppBar(coins: 1240, onSettingsPressed: () {}),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            _buildProfileHero(),
            const SizedBox(height: 32),
            _buildStatsGrid(),
            const SizedBox(height: 32),
            _buildBadges(),
            const SizedBox(height: 32),
            _buildRecentMatches(),
          ],
        ),
      ),
      bottomNavigationBar: BottomNavBar(currentIndex: 3, onTap: (i) {}),
    );
  }

  Widget _buildProfileHero() {
    return Column(
      children: [
        Stack(
          alignment: Alignment.bottomCenter,
          children: [
            Container(
              width: 140, height: 140,
              padding: const EdgeInsets.all(4),
              decoration: BoxDecoration(shape: BoxShape.circle, border: Border.all(color: Colors.black12)),
              child: const CircleAvatar(backgroundImage: NetworkImage('https://lh3.googleusercontent.com/aida-public/AB6AXuCOgCx74XkxLfEfXhV3OdedlHvcmaszwAO5wP7qDCFhiVIMgZRSN9SVwBELqrIBK4wM8sKu7ADq3AbP0OkXsJ3vsMRwzI3WcbVLjmB5WTL2FXiN0enOK0o2ybmlpsiwLFh10e2tkOjN164GjgtLyv9CnPe7GELXfQwyQO5DlCMflcAYaN7WdcDhnk4H3JSt5DuhTu-HrUeUWvlP17fmAZH9RxVuyP9Ux8rHn8BVdgUsEEC6BizCiE5uW1zmcoTBGfhxrbTwKci8MPaU')),
            ),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
              decoration: BoxDecoration(gradient: AppColors.kineticGradient, borderRadius: BorderRadius.circular(20)),
              child: const Text('LEVEL 12', style: TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.bold)),
            ),
          ],
        ),
        const SizedBox(height: 16),
        const Text('Player Profile', style: TextStyle(fontSize: 28, fontWeight: FontWeight.w900)),
        const Text('WORD NINJA', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.bold, letterSpacing: 2)),
      ],
    );
  }

  Widget _buildStatsGrid() {
    return GridView.count(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      crossAxisCount: 2,
      mainAxisSpacing: 12,
      crossAxisSpacing: 12,
      children: [
        _buildStatCard('Total Wins', '124', Icons.emoji_events, AppColors.surfaceLow, AppColors.primary),
        _buildStatCard('Win Rate', '68%', Icons.trending_up, AppColors.primary, Colors.white),
        _buildStatCard('Best Word', 'LEXICON', Icons.star, AppColors.secondaryFixed, AppColors.secondary),
        _buildStatCard('Streak', '07', Icons.local_fire_department, AppColors.surfaceHighest, AppColors.error),
      ],
    );
  }

  Widget _buildStatCard(String label, String val, IconData icon, Color bg, Color tint) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(24)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icon, color: tint),
          const Spacer(),
          Text(val, style: TextStyle(fontSize: 24, fontWeight: FontWeight.w900, color: tint)),
          Text(label.toUpperCase(), style: TextStyle(fontSize: 8, fontWeight: FontWeight.bold, color: tint.withOpacity(0.6))),
        ],
      ),
    );
  }

  Widget _buildBadges() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('Mastery Badges', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
        const SizedBox(height: 16),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            _badge(Icons.award, Colors.black12),
            _badge(Icons.bolt, AppColors.secondaryFixed),
            _badge(Icons.shield, AppColors.primaryFixed),
            _badge(Icons.star, Colors.black12),
          ],
        ),
      ],
    );
  }

  Widget _badge(IconData icon, Color bg) => Container(width: 64, height: 64, decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(16)), child: Icon(icon, color: Colors.white, size: 32));

  Widget _buildRecentMatches() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [const Text('Recent Matches', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)), TextButton(onPressed: () {}, child: const Text('View All'))]),
        const SizedBox(height: 16),
        _matchItem('Kwame_99', true, '1,420'),
        const SizedBox(height: 12),
        _matchItem('Lexi_Queen', false, '1,080'),
      ],
    );
  }

  Widget _matchItem(String name, bool win, String score) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(20), border: Border(left: BorderSide(color: win ? AppColors.primary : AppColors.error, width: 4))),
      child: Row(
        children: [
          const CircleAvatar(radius: 20, backgroundColor: AppColors.surfaceLow),
          const SizedBox(width: 12),
          Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(name, style: const TextStyle(fontWeight: FontWeight.bold)), Text(win ? 'WON +25 XP' : 'LOST -12 XP', style: TextStyle(fontSize: 10, color: win ? AppColors.primary : AppColors.error, fontWeight: FontWeight.bold))])),
          Column(crossAxisAlignment: CrossAxisAlignment.end, children: [Text(score, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)), const Text('FINAL SCORE', style: TextStyle(fontSize: 8))]),
        ],
      ),
    );
  }
}
