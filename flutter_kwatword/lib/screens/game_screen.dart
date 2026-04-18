import 'package:flutter/material.dart';
import 'package:kwatword/theme/app_colors.dart';
import 'dart:async';

class GameScreen extends StatefulWidget {
  const GameScreen({super.key});

  @override
  State<GameScreen> createState() => _GameScreenState();
}

class _GameScreenState extends State<GameScreen> {
  bool matchmaking = true;
  int timeLeft = 45;
  String currentWord = "";
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    Future.delayed(const Duration(seconds: 3), () {
      if (mounted) {
        setState(() => matchmaking = false);
        _startTimer();
      }
    });
  }

  void _startTimer() {
    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (timeLeft > 0) {
        setState(() => timeLeft--);
      } else {
        timer.cancel();
      }
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (matchmaking) return _buildMatchmaking();

    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            _buildArenaHeader(),
            const Spacer(),
            _buildLetterGrid(),
            const Spacer(),
            _buildWordIndicator(),
            _buildWordChips(),
            const SizedBox(height: 32),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {},
        backgroundColor: AppColors.secondaryFixed,
        child: const Icon(Icons.message, color: Colors.black87),
      ),
    );
  }

  Widget _buildMatchmaking() {
    return Scaffold(
      backgroundColor: AppColors.onSurface.withOpacity(0.9),
      body: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Center(
            child: Stack(
              alignment: Alignment.center,
              children: [
                SizedBox(
                  width: 200,
                  height: 200,
                  child: CircularProgressIndicator(
                    color: AppColors.secondaryFixed,
                    strokeWidth: 6,
                  ),
                ),
                Container(
                  width: 140,
                  height: 140,
                  decoration: const BoxDecoration(
                    shape: BoxShape.circle,
                    image: DecorationImage(
                      image: NetworkImage('https://lh3.googleusercontent.com/aida-public/AB6AXuCwx90Hapk_dQgySarEsRiB41QpDawrCjFclQMKvp4nx8ZMMeHr6x6OW6HVMhtmTE0lALmYxsM0eljYYoQLNjpoIcQesCDCEqmp0y9NsomMa1pDfG49BlErDRZcnqHoIDjL7gilU-FJDFwIXF2jxbJeqlhUC7NRh_ujCp53KzU8mpkLZilTEGoCDDhifxD4NMBDhluaD7rtmPC3hp4MjX9OeKw_LWNyxxoWarEgtg_xRF0pL_ntjgiK5h3DNv1dHPkSgG6iRvb5Fgln'),
                      fit: BoxFit.cover,
                    ),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 40),
          const Text('Finding your challenger...', style: TextStyle(color: Colors.white, fontSize: 24, fontWeight: FontWeight.bold)),
          const Text('Searching for someone at your skill level', style: TextStyle(color: Colors.white60)),
          const SizedBox(height: 80),
          TextButton.icon(
            onPressed: () => Navigator.pop(context),
            icon: const Icon(Icons.close, color: Colors.white),
            label: const Text('Cancel', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
          ),
        ],
      ),
    );
  }

  Widget _buildArenaHeader() {
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          _buildDuelerCard('You', '1,240', AppColors.primary, 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5mB62W87oFDzNCHKJJANsqQSsMwFuO52zE6OB8pTVufpq2BIx6AjH_fi0ff0UPT2oLIzC9tVPhJC9lg5D4_FnrzbFCGqYcAGjpBBDyBysgqW4dIzpj08mPebVbzIg7bJ2xmGVxVuu52Evk2Q--6cDUj_9dcj8nr9TSlY7mQAACtUC_mK_b3zEqIdLO3njgTVy23cRcLfalIjrP5JddAO5VOuMj-uYs3UjiPxf8ScjyHHU1kugNL1s0iUVY994uGIgEAKrjekWWisT'),
          _buildTimer(),
          _buildDuelerCard('Amadou', '980', AppColors.error, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMFw4Qg0lCACMlMgJSmrbt9MYmqKQMH84DMKh5dLhNCYt36aWl68Nx36nxvnhJqO3HSIgjjWXda0jqqq10IelCfhh-SUK47z4zLpYNo_haRe-oStA_9shByOU91vqlEjpnqbhvEFwo5ADDiVxTMphlhz5TSOUbWNzbqEC_Op0u5XewqCyI6QF6zOvEdg3zTfNt43OIt-XHhhm3GCNt0p_mnt1Y8-WEV_prs1x2cYej4qX45Hh1ml3gXgmOwoJQIkTdTlkmm5dY94fn'),
        ],
      ),
    );
  }

  Widget _buildDuelerCard(String role, String score, Color color, String img) {
    return Column(
      children: [
        Stack(
          alignment: Alignment.bottomCenter,
          clipBehavior: Clip.none,
          children: [
            Container(
              width: 56, height: 56,
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: color, width: 2),
                image: DecorationImage(image: NetworkImage(img), fit: BoxFit.cover),
              ),
            ),
            Positioned(
              bottom: -8,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(10)),
                child: Text(role.toUpperCase(), style: const TextStyle(color: Colors.white, fontSize: 8, fontWeight: FontWeight.bold)),
              ),
            ),
          ],
        ),
        const SizedBox(height: 16),
        Text(score, style: TextStyle(color: color, fontSize: 24, fontWeight: FontWeight.bold)),
      ],
    );
  }

  Widget _buildTimer() {
    return Column(
      children: [
        Stack(
          alignment: Alignment.center,
          children: [
            SizedBox(
              width: 72, height: 72,
              child: CircularProgressIndicator(
                value: timeLeft / 45,
                color: AppColors.secondary,
                backgroundColor: AppColors.surfaceLow,
                strokeWidth: 4,
              ),
            ),
            Text('$timeLeft', style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w900)),
          ],
        ),
        const Text('SEC LEFT', style: TextStyle(fontSize: 8, fontWeight: FontWeight.bold, color: AppColors.secondary)),
      ],
    );
  }

  Widget _buildLetterGrid() {
    final letters = "MBKOLEATWRDIXPLASGAMYOTNUHJKWATLOPZUVBRQASDFGHJ".split("");
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 16),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(color: AppColors.surfaceLow, borderRadius: BorderRadius.circular(32)),
      child: GridView.builder(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 7, crossAxisSpacing: 8, mainAxisSpacing: 8,
        ),
        itemCount: letters.length,
        itemBuilder: (context, i) {
          final l = letters[i];
          final isT = ["K","W","A","T"].contains(l) && i < 28;
          return Container(
            decoration: BoxDecoration(
              color: isT ? AppColors.primary : Colors.white,
              borderRadius: BorderRadius.circular(12),
              boxShadow: const [BoxShadow(color: Colors.black12, blurRadius: 2)],
            ),
            alignment: Alignment.center,
            child: Text(l, style: TextStyle(
              color: isT ? Colors.white : AppColors.onSurface,
              fontSize: 18, fontWeight: FontWeight.bold
            )),
          );
        },
      ),
    );
  }

  Widget _buildWordIndicator() {
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 24),
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
      decoration: BoxDecoration(
        color: Colors.white, border: Border.all(color: AppColors.primary.withOpacity(0.1)),
        borderRadius: BorderRadius.circular(30),
      ),
      child: const Text('KWAT', style: TextStyle(color: AppColors.primary, fontSize: 24, fontWeight: FontWeight.w900, letterSpacing: 4)),
    );
  }

  Widget _buildWordChips() {
    final words = ['NDOUMA +120', 'BOCK +80', 'TARA +40'];
    return Wrap(
      spacing: 8,
      children: words.map((w) => Chip(
        label: Text(w, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: Colors.white)),
        backgroundColor: AppColors.primary,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
      )).toList(),
    );
  }
}
