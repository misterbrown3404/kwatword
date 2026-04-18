import 'package:flutter/material.dart';
import 'package:kwatword/theme/app_colors.dart';
import 'package:kwatword/screens/lobby_screen.dart';
import 'package:kwatword/screens/game_screen.dart';

class ResultsScreen extends StatelessWidget {
  const ResultsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Stack(
        children: [
          Container(color: AppColors.primaryContainer.withOpacity(0.2)),
          SafeArea(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                children: [
                  const SizedBox(height: 40),
                  const Text('BATTLE OVER', style: TextStyle(fontSize: 48, fontWeight: FontWeight.w900, color: AppColors.primary, fontStyle: FontStyle.italic)),
                  const Text('STADIUM: CENTRAL MARKET', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: AppColors.onSurfaceVariant, letterSpacing: 2)),
                  const Spacer(),
                  _buildVictoryCard(),
                  const SizedBox(height: 32),
                  _buildLoserMiniCard(),
                  const Spacer(),
                  _buildActions(context),
                  const SizedBox(height: 32),
                ],
              ),
            ),
          ),
          _buildStatsFooter(),
        ],
      ),
    );
  }

  Widget _buildVictoryCard() {
    return Column(
      children: [
        Stack(
          alignment: Alignment.bottomRight,
          children: [
            Container(
              width: 120, height: 120,
              padding: const EdgeInsets.all(4),
              decoration: const BoxDecoration(color: AppColors.secondaryFixed, shape: BoxShape.circle),
              child: const CircleAvatar(backgroundImage: NetworkImage('https://lh3.googleusercontent.com/aida-public/AB6AXuA3Wtc9OhSj0hnO902ENv7T_pXLNOp-BzUkn1PMfbe854CYf_JhgN_JL0Hl8KqmqKpJflnWiFkITtwkc7t9eFSNO0qwKKWOG4Hhgkz9O_y0BlhJ_goRosruamqBfAsQ0c6_X0iJD_clr7mAA-oyvzLMF5k7aCuypk2Xu8k7b4EuhyjzSs0hvARSE0bt-yqhdZhIUFp7OF5f1tlOIURK6zgdX4oPL2ORzyPgcYMGNByQBnTGaMLvkISWOc9RqYTCCQSlAsDOxQrj5stt')),
            ),
            Container(
              padding: const EdgeInsets.all(8),
              decoration: const BoxDecoration(color: AppColors.secondaryFixed, shape: BoxShape.circle),
              child: const Icon(Icons.star, color: AppColors.onSecondary, size: 20),
            ),
          ],
        ),
        const SizedBox(height: 12),
        Container(
          width: double.infinity,
          padding: const EdgeInsets.all(24),
          decoration: BoxDecoration(
            gradient: const LinearGradient(colors: [AppColors.tertiary, AppColors.primary]),
            borderRadius: BorderRadius.circular(32),
          ),
          child: const Column(
            children: [
              Text('YOU WIN!', style: TextStyle(color: Colors.white, fontSize: 32, fontWeight: FontWeight.w900)),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(Icons.monetization_on, color: AppColors.secondaryFixed),
                  SizedBox(width: 8),
                  Text('+50 KwatCoins', style: TextStyle(color: AppColors.secondaryFixed, fontSize: 20, fontWeight: FontWeight.bold)),
                ],
              ),
              Divider(height: 32, color: Colors.white10),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('ACCURACY', style: TextStyle(color: Colors.white54, fontSize: 10)), Text('94%', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold))]),
                  Column(crossAxisAlignment: CrossAxisAlignment.end, children: [Text('BEST WORD', style: TextStyle(color: Colors.white54, fontSize: 10)), Text('KINETIC', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold, fontStyle: FontStyle.italic))]),
                ],
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildLoserMiniCard() {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(24)),
      child: const Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          CircleAvatar(radius: 20, backgroundImage: NetworkImage('https://lh3.googleusercontent.com/aida-public/AB6AXuBj_yBVyNVV_uUDHuNaBeBw9Mw1zaTNi19QZ2G_33feh9-OGYZOr9e6VH-CsQBHE_6SrUe50sZ3JJ3bP4kbVYSVyWG-5MZKi61L1CksLTXCgdTPnlhaDXaYjUsXSigxlSMovKXxXsG9tFCwzEiT7q5j3faoZ-q7UXT0kt-GDya6TnhO089DbuliygWuOK4QfkO04b6uPUfhkh4iQ7eKVrEKeCpWUnHm-1dp4WHP_lX1WB3k9G1gih0g4e_9wvnMtqCHv5kPC2DEEabz')),
          SizedBox(width: 16),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('GOOD EFFORT!', style: TextStyle(fontWeight: FontWeight.bold)),
              Text('+5 KwatCoins', style: TextStyle(fontSize: 12, color: AppColors.primary, fontWeight: FontWeight.w800)),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildActions(BuildContext context) {
    return Column(
      children: [
        ElevatedButton(
          onPressed: () => Navigator.pushReplacement(context, MaterialPageRoute(builder: (context) => const GameScreen())),
          style: ElevatedButton.styleFrom(
            backgroundColor: AppColors.primary, foregroundColor: Colors.white,
            minimumSize: const Size(double.infinity, 64),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
          ),
          child: const Text('PLAY AGAIN', style: TextStyle(fontWeight: FontWeight.bold)),
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(child: OutlinedButton(onPressed: () => Navigator.pushReplacement(context, MaterialPageRoute(builder: (context) => const LobbyScreen())), child: const Text('LOBBY'))),
            const SizedBox(width: 12),
            Expanded(child: OutlinedButton(onPressed: () {}, child: const Text('SHARE'))),
          ],
        ),
      ],
    );
  }

  Widget _buildStatsFooter() {
    return Positioned(
      bottom: 0, left: 0, right: 0,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 20),
        color: Colors.white70,
        child: const Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Column(children: [Text('STREAK', style: TextStyle(fontSize: 10)), Text('12 WINS', style: TextStyle(fontWeight: FontWeight.bold))]),
            VerticalDivider(),
            Column(children: [Text('GLOBAL RANK', style: TextStyle(fontSize: 10)), Text('#1,402', style: TextStyle(fontWeight: FontWeight.bold))]),
          ],
        ),
      ),
    );
  }
}
