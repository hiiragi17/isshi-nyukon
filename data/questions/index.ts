import type { Question } from "@/types";
import { normalizeQuestion } from "@/lib/questions";
import { nijuuJouto } from "./kenri/nijuu-jouto";
import { sagiKyouhaku } from "./kenri/sagi-kyouhaku";
import { mukenDairi } from "./kenri/muken-dairi";
import { coolingOff } from "./gyoho/cooling-off";
import { hoshu } from "./gyoho/hoshu";
import { koukokuKisei } from "./gyoho/koukoku-kisei";
import { chintaiKoukoku } from "./gyoho/chintai-koukoku";
import { juuyouJikou } from "./gyoho/juuyou-jikou";
import { sanjunanaJou } from "./gyoho/sanjunana-jou";
import { baikaiKeiyaku } from "./gyoho/baikai-keiyaku";
import { menkyo } from "./gyoho/menkyo";
import { takkenshi } from "./gyoho/takkenshi";
import { hachishuSeigen } from "./gyoho/hachishu-seigen";
import { ishiHyouji } from "./kenri/ishi-hyouji";
import { shakuchiShakka } from "./kenri/shakuchi-shakka";
import { teitouken } from "./kenri/teitouken";
import { bukkenHendo } from "./kenri/bukken-hendo";
import { souzokuTouki } from "./kenri/souzoku-touki";
import { souzokubun } from "./kenri/souzokubun";
import { nochiHou } from "./horei/nochi-hou";
import { kokudoTodokede } from "./horei/kokudo-todokede";
import { moridoKisei } from "./horei/morido-kisei";
import { youtoChiiki } from "./horei/youto-chiiki";
import { kaihatsuKyoka } from "./horei/kaihatsu-kyoka";
import { kenpeiYoseki } from "./horei/kenpei-yoseki";
import { yosekiCalc } from "./horei/yoseki-calc";
import { fudousanShutokuzei } from "./zei/fudousan-shutokuzei";
import { koteiShisanzei } from "./zei/kotei-shisanzei";
import { inshizei } from "./zei/inshizei";
import { chikaKoji } from "./zei/chika-koji";
import { eigyouHoshoukin } from "./gyoho/eigyou-hoshoukin";
import { hoshouKyoukai } from "./gyoho/hoshou-kyoukai";
import { jimushoAnnaijo } from "./gyoho/jimusho-annaijo";
import { kantokuShobun } from "./gyoho/kantoku-shobun";
import { kashiTanpoRikou } from "./gyoho/kashi-tanpo-rikou";
import { hachishuSonota } from "./gyoho/hachishu-sonota";
import { kyoutakushoSetsumei } from "./gyoho/kyoutakusho-setsumei";
import { juugyoushaHyoushiki } from "./gyoho/juugyousha-hyoushiki";
import { seigenKoui } from "./kenri/seigen-koui";
import { keiyakuFutekigou } from "./kenri/keiyaku-futekigou";
import { saimuFurikou } from "./kenri/saimu-furikou";
import { hoshouRentai } from "./kenri/hoshou-rentai";
import { chintaishaku } from "./kenri/chintaishaku";
import { shoumetsuJikou } from "./kenri/shoumetsu-jikou";
import { kyouyuu } from "./kenri/kyouyuu";
import { fudousanTouki } from "./kenri/fudousan-touki";
import { kenchikuKakunin } from "./horei/kenchiku-kakunin";
import { toshiKeikaku } from "./horei/toshi-keikaku";
import { shudanKitei } from "./horei/shudan-kitei";
import { kukakuSeiri } from "./horei/kukaku-seiri";
import { tourokuMenkyozei } from "./zei/touroku-menkyozei";
import { joutoShotoku } from "./zei/jouto-shotoku";
import { kanteiHyouka } from "./zei/kantei-hyouka";
import { kikou } from "./zei/kikou";
import { tochi } from "./zei/tochi";
import { tatemono } from "./zei/tatemono";
import { keihinHyoujihou } from "./zei/keihin-hyoujihou";
import { kubunShoyuu } from "./kenri/kubun-shoyuu";
import { fuhouKoui } from "./kenri/fuhou-koui";
import { saikenJouto } from "./kenri/saiken-jouto";
import { kikenFutan } from "./kenri/kiken-futan";
import { igonIryubun } from "./kenri/igon-iryubun";
import { hyokenDairi } from "./kenri/hyoken-dairi";
import { ukeoiInin } from "./kenri/ukeoi-inin";
import { menkyoYohi } from "./gyoho/menkyo-yohi";
import { shutokuJikou } from "./kenri/shutoku-jikou";
import { shiyouTaishaku } from "./kenri/shiyou-taishaku";
import { rentaiSaimu } from "./kenri/rentai-saimu";
import { tantaiKitei } from "./horei/tantai-kitei";
import { shakuchi } from "./kenri/shakuchi";
import { shakka } from "./kenri/shakka";
import { menkyoTodokede } from "./gyoho/menkyo-todokede";
import { koukokuKaishi } from "./gyoho/koukoku-kaishi";
import { gyoushaMeibo } from "./gyoho/gyousha-meibo";
import { juugyoushaMeibo } from "./gyoho/juugyousha-meibo";
import { shoyuukenRyuuho } from "./gyoho/shoyuuken-ryuuho";
import { zoyozei } from "./zei/zoyozei";
import { coolingOffHyoushiki } from "./gyoho/cooling-off-hyoushiki";
import { bensai } from "./kenri/bensai";
import { juuyouJikou2 } from "./gyoho/juuyou-jikou-2";
import { sanjunanaJou2 } from "./gyoho/sanjunana-jou-2";
import { hachishuSeigen2 } from "./gyoho/hachishu-seigen-2";
import { baikaiKeiyaku2 } from "./gyoho/baikai-keiyaku-2";
import { hoshu2 } from "./gyoho/hoshu-2";
import { hoshu3 } from "./gyoho/hoshu-3";
import { hoshuChintai } from "./gyoho/hoshu-chintai";
import { hoshuBaibaiSoho } from "./gyoho/hoshu-baibai-soho";
import { hoshuTeirenAkiya } from "./gyoho/hoshu-teiren-akiya";
import { hoshuMenzei } from "./gyoho/hoshu-menzei";
import { kenpeiCalc } from "./horei/kenpei-calc";
import { kenpeiCalc2 } from "./horei/kenpei-calc-2";
import { yosekiCalc2 } from "./horei/yoseki-calc-2";
import { yosekiCalc3 } from "./horei/yoseki-calc-3";
import { eigyouHoshoukinCalc } from "./gyoho/eigyou-hoshoukin-calc";
import { hoshouKyoukaiCalc } from "./gyoho/hoshou-kyoukai-calc";
import { hoshouKyoukaiCalc2 } from "./gyoho/hoshou-kyoukai-calc-2";
import { souzokubun3 } from "./kenri/souzokubun-3";
import { souzokubun4 } from "./kenri/souzokubun-4";
import { souzokubun5 } from "./kenri/souzokubun-5";
import { koukokuKaishiSpot } from "./gyoho/koukoku-kaishi-spot";
import { shutokuzeiCalc } from "./zei/shutokuzei-calc";
import { shutokuzeiCalc2 } from "./zei/shutokuzei-calc-2";
import { koteiShisanzeiCalc } from "./zei/kotei-shisanzei-calc";
import { koteiShisanzeiCalc2 } from "./zei/kotei-shisanzei-calc-2";
import { coolingOff2 } from "./gyoho/cooling-off-2";
import { menkyo2 } from "./gyoho/menkyo-2";
import { takkenshi2 } from "./gyoho/takkenshi-2";
import { hoshouKyoukai2 } from "./gyoho/hoshou-kyoukai-2";
import { kantokuShobun2 } from "./gyoho/kantoku-shobun-2";
import { kanriKanrishaHoushiki } from "./gyoho/kanri-kanrisha-houshiki";
import { kaihatsuKyoka2 } from "./horei/kaihatsu-kyoka-2";
import { nochiHou2 } from "./horei/nochi-hou-2";
import { kokudoTodokede2 } from "./horei/kokudo-todokede-2";
import { hanshuuhou } from "./gyoho/hanshuuhou";
import { youtoChiiki2 } from "./horei/youto-chiiki-2";
import { kenpeiYoseki2 } from "./horei/kenpei-yoseki-2";
import { toshiKeikaku2 } from "./horei/toshi-keikaku-2";
import { tantaiKitei2 } from "./horei/tantai-kitei-2";
import { shudanKitei2 } from "./horei/shudan-kitei-2";
import { moridoKisei2 } from "./horei/morido-kisei-2";
import { kukakuSeiri2 } from "./horei/kukaku-seiri-2";
import { rentaiSaimu2 } from "./kenri/rentai-saimu-2";
import { chintaishaku2 } from "./kenri/chintaishaku-2";
import { souzokubun2 } from "./kenri/souzokubun-2";
import { ishiHyouji2 } from "./kenri/ishi-hyouji-2";
import { hyokenDairi2 } from "./kenri/hyoken-dairi-2";
import { teitouken2 } from "./kenri/teitouken-2";
import { jikoKeiyaku } from "./kenri/jiko-keiyaku";
import { teitouken3 } from "./kenri/teitouken-3";
import { songaiBaishou2 } from "./kenri/songai-baishou-2";
import { haiguushaTankiKyojuu2 } from "./kenri/haiguusha-tanki-kyojuu-2";
import { souzokuninFusonzai2 } from "./kenri/souzokunin-fusonzai-2";
import { bunkatsuFukabun2 } from "./kenri/bunkatsu-fukabun-2";
import { sentakuSaiken2 } from "./kenri/sentaku-saiken-2";
import { chijouken2 } from "./kenri/chijouken-2";
import { torikeshiTsuinin2 } from "./kenri/torikeshi-tsuinin-2";
import { kaijoKouka2 } from "./kenri/kaijo-kouka-2";
import { fuufuZaisan2 } from "./kenri/fuufu-zaisan-2";
import { senyuuKajitsu2 } from "./kenri/senyuu-kajitsu-2";
import { kinsenSaimu2 } from "./kenri/kinsen-saimu-2";
import { tenpu2 } from "./kenri/tenpu-2";
import { shinkenRiekiSouhan2 } from "./kenri/shinken-rieki-souhan-2";
import { bensaiJuutou2 } from "./kenri/bensai-juutou-2";
import { daisanshaKeiyaku2 } from "./kenri/daisansha-keiyaku-2";
import { shakuchiKyoka2 } from "./kenri/shakuchi-kyoka-2";
import { saikenshaDaii2 } from "./kenri/saikensha-daii-2";
import { kiyobunTokubetsuJueki2 } from "./kenri/kiyobun-tokubetsu-jueki-2";
import { kaimodoshi2 } from "./kenri/kaimodoshi-2";
import { teitoukenKouryoku2 } from "./kenri/teitouken-kouryoku-2";
import { shoyuushaFumeiTochi2 } from "./kenri/shoyuusha-fumei-tochi-2";
import { kikanKeisan2 } from "./kenri/kikan-keisan-2";
import { senyuuUttae2 } from "./kenri/senyuu-uttae-2";
import { neteitouken2 } from "./kenri/neteitouken-2";
import { tetsuke2 } from "./kenri/tetsuke-2";
import { setsubiSecchiken2 } from "./kenri/setsubi-secchiken-2";
import { kondou2 } from "./kenri/kondou-2";
import { houritsuKoui2 } from "./kenri/houritsu-koui-2";
import { saimuHikiuke2 } from "./kenri/saimu-hikiuke-2";
import { isanBunkatsu2 } from "./kenri/isan-bunkatsu-2";
import { shakuchiShakka2 } from "./kenri/shakuchi-shakka-2";
import { saikenJouto2 } from "./kenri/saiken-jouto-2";
import { kikenFutan2 } from "./kenri/kiken-futan-2";
import { shakuchi2 } from "./kenri/shakuchi-2";
import { bensai2 } from "./kenri/bensai-2";
import { teikeiYakkan2 } from "./kenri/teikei-yakkan-2";
import { benzaiDaii2 } from "./kenri/benzai-daii-2";
import { souzokuKekkaku2 } from "./kenri/souzoku-kekkaku-2";
import { dairiKoui2 } from "./kenri/dairi-koui-2";
import { bensaiTeikyou2 } from "./kenri/bensai-teikyou-2";
import { zouyo2 } from "./kenri/zouyo-2";
import { chiekiken2 } from "./kenri/chiekiken-2";
import { kitaku2 } from "./kenri/kitaku-2";
import { sagaiKoui2 } from "./kenri/sagai-koui-2";
import { kumiai2 } from "./kenri/kumiai-2";
import { igonHoushiki } from "./kenri/igon-houshiki";
import { ininHoushuu } from "./kenri/inin-houshuu";
import { shiyouTaishaku2 } from "./kenri/shiyou-taishaku-2";
import { shouhiTaishaku2 } from "./kenri/shouhi-taishaku-2";
import { sentakuSaiken } from "./kenri/sentaku-saiken";
import { souzokuninFusonzai } from "./kenri/souzokunin-fusonzai";
import { izouKouryoku } from "./kenri/izou-kouryoku";
import { igonShikkousha } from "./kenri/igon-shikkousha";
import { fuhouKoui2 } from "./kenri/fuhou-koui-2";
import { bunkatsuFukabun } from "./kenri/bunkatsu-fukabun";
import { fuufuZaisan } from "./kenri/fuufu-zaisan";
import { senyuuKajitsu } from "./kenri/senyuu-kajitsu";
import { songaiBaishou } from "./kenri/songai-baishou";
import { sourinKankei3 } from "./kenri/sourin-kankei-3";
import { haiguushaTankiKyojuu } from "./kenri/haiguusha-tanki-kyojuu";
import { sourinKankei2 } from "./kenri/sourin-kankei-2";
import { teitouken4 } from "./kenri/teitouken-4";
import { torikeshiTsuinin } from "./kenri/torikeshi-tsuinin";
import { kaijoKouka } from "./kenri/kaijo-kouka";
import { chintaishakuChii } from "./kenri/chintaishaku-chii";
import { jutakuLoanKoujo } from "./zei/jutaku-loan-koujo";
import { fudousanTouki2 } from "./kenri/fudousan-touki-2";
import { kubunShoyuu2 } from "./kenri/kubun-shoyuu-2";
import { koteiShisanzei2 } from "./zei/kotei-shisanzei-2";
import { joutoShotoku2 } from "./zei/jouto-shotoku-2";
import { chikaKoji2 } from "./zei/chika-koji-2";
import { kikou2 } from "./zei/kikou-2";
import { hanshuuhou2 } from "./gyoho/hanshuuhou-2";
import { kanriKanrishaHoushiki2 } from "./gyoho/kanri-kanrisha-houshiki-2";
import { coolingOffHyoushiki2 } from "./gyoho/cooling-off-hyoushiki-2";
import { hachishuSonota2 } from "./gyoho/hachishu-sonota-2";
import { shoyuukenRyuuho2 } from "./gyoho/shoyuuken-ryuuho-2";
import { jimushoAnnaijo2 } from "./gyoho/jimusho-annaijo-2";
import { juugyoushaHyoushiki2 } from "./gyoho/juugyousha-hyoushiki-2";
import { juugyoushaMeibo2 } from "./gyoho/juugyousha-meibo-2";
import { kashiTanpoRikou2 } from "./gyoho/kashi-tanpo-rikou-2";
import { toukei } from "./zei/toukei";
import { toukei2 } from "./zei/toukei-2";
import { sourinKankei } from "./kenri/sourin-kankei";
import { chiekiken } from "./kenri/chiekiken";
import { setsubiSecchiken } from "./kenri/setsubi-secchiken";
import { gyomuKinshi } from "./gyoho/gyomu-kinshi";
import { gyomuKinshi2 } from "./gyoho/gyomu-kinshi-2";
import { shoyuushaFumeiTochi } from "./kenri/shoyuusha-fumei-tochi";
import { tanpoBukken } from "./kenri/tanpo-bukken";
import { sonotaHouki } from "./horei/sonota-houki";
import { tanpoBukken2 } from "./kenri/tanpo-bukken-2";
import { tanpoBukken3 } from "./kenri/tanpo-bukken-3";
import { tanpoBukken4 } from "./kenri/tanpo-bukken-4";
import { tanpoBukken5 } from "./kenri/tanpo-bukken-5";
import { tanpoBukken6 } from "./kenri/tanpo-bukken-6";
import { tanpoBukken7 } from "./kenri/tanpo-bukken-7";
import { tanpoBukken8 } from "./kenri/tanpo-bukken-8";
import { tanpoBukken9 } from "./kenri/tanpo-bukken-9";
import { joukenKigen } from "./kenri/jouken-kigen";
import { futouRitoku } from "./kenri/futou-ritoku";
import { zouyo } from "./kenri/zouyo";
import { kigen } from "./kenri/kigen";
import { juuyouJikou3 } from "./gyoho/juuyou-jikou-3";
import { sanjunanaJou3 } from "./gyoho/sanjunana-jou-3";
import { baikaiKeiyaku3 } from "./gyoho/baikai-keiyaku-3";
import { hachishuSeigen3 } from "./gyoho/hachishu-seigen-3";
import { jimushoAnnaijo3 } from "./gyoho/jimusho-annaijo-3";
import { kashiTanpoRikou3 } from "./gyoho/kashi-tanpo-rikou-3";
import { hanshuuhou3 } from "./gyoho/hanshuuhou-3";
import { fuzaisha } from "./kenri/fuzaisha";
import { juuyouJikou4 } from "./gyoho/juuyou-jikou-4";
import { kondou } from "./kenri/kondou";
import { hachishuSeigen4 } from "./gyoho/hachishu-seigen-4";
import { baikaiKeiyaku4 } from "./gyoho/baikai-keiyaku-4";
import { sanjugoSanjunanaShiwake } from "./gyoho/sanjugo-sanjunana-shiwake";
import { jimushoAnnaijo4 } from "./gyoho/jimusho-annaijo-4";
import { jimushoAnnaijo5 } from "./gyoho/jimusho-annaijo-5";
import { takkenshi3 } from "./gyoho/takkenshi-3";
import { juuyouJikou5 } from "./gyoho/juuyou-jikou-5";
import { juuyouJikou6 } from "./gyoho/juuyou-jikou-6";
import { eigyouHoshoukin2 } from "./gyoho/eigyou-hoshoukin-2";
import { hoshouKyoukai3 } from "./gyoho/hoshou-kyoukai-3";
import { gyomuKinshi3 } from "./gyoho/gyomu-kinshi-3";
import { coolingOff3 } from "./gyoho/cooling-off-3";
import { hitoNoShi } from "./gyoho/hito-no-shi";
import { hoshuNagaiAkiya } from "./gyoho/hoshu-nagai-akiya";
import { takkenshi4 } from "./gyoho/takkenshi-4";
import { hanshuuhou4 } from "./gyoho/hanshuuhou-4";
import { fudousanTouki3 } from "./kenri/fudousan-touki-3";
import { kubunShoyuu3 } from "./kenri/kubun-shoyuu-3";
import { shakka2 } from "./kenri/shakka-2";
import { shutokuJikou2 } from "./kenri/shutoku-jikou-2";
import { seigenKoui2 } from "./kenri/seigen-koui-2";
import { keiyakuSeiritsu } from "./kenri/keiyaku-seiritsu";
import { igon2 } from "./kenri/igon-2";
import { kubunShoyuu4 } from "./kenri/kubun-shoyuu-4";
import { fudousanTouki4 } from "./kenri/fudousan-touki-4";
import { houritsuKoui } from "./kenri/houritsu-koui";
import { saimuHikiuke } from "./kenri/saimu-hikiuke";
import { rikouChitai } from "./kenri/rikou-chitai";
import { kikanKeisan } from "./kenri/kikan-keisan";
import { senyuuUttae } from "./kenri/senyuu-uttae";
import { kubunShoyuu5 } from "./kenri/kubun-shoyuu-5";
import { neteitouken } from "./kenri/neteitouken";
import { tetsuke } from "./kenri/tetsuke";
import { souzokuShounin } from "./kenri/souzoku-shounin";
import { isanBunkatsu } from "./kenri/isan-bunkatsu";
import { shakuchiKyoka } from "./kenri/shakuchi-kyoka";
import { moridoKisei3 } from "./horei/morido-kisei-3";
import { kukakuSeiri3 } from "./horei/kukaku-seiri-3";
import { kaihatsuKyoka3 } from "./horei/kaihatsu-kyoka-3";
import { nochiHou3 } from "./horei/nochi-hou-3";
import { kokudoTodokede3 } from "./horei/kokudo-todokede-3";
import { toshiKeikaku3 } from "./horei/toshi-keikaku-3";
import { tantaiKitei3 } from "./horei/tantai-kitei-3";
import { joureiSeigen } from "./horei/jourei-seigen";
import { moridoKisei4 } from "./horei/morido-kisei-4";
import { kaihatsuKyoka4 } from "./horei/kaihatsu-kyoka-4";
import { kukakuSeiri4 } from "./horei/kukaku-seiri-4";
import { nochiHou4 } from "./horei/nochi-hou-4";
import { kokudoTodokede4 } from "./horei/kokudo-todokede-4";
import { kenchikuKakunin2 } from "./horei/kenchiku-kakunin-2";
import { toshiKeikaku4 } from "./horei/toshi-keikaku-4";
import { fudousanShutokuzei2 } from "./zei/fudousan-shutokuzei-2";
import { koteiShisanzei3 } from "./zei/kotei-shisanzei-3";
import { inshizei2 } from "./zei/inshizei-2";
import { inshizei3 } from "./zei/inshizei-3";
import { kanteiHyouka2 } from "./zei/kantei-hyouka-2";
import { shouhiTaishaku } from "./kenri/shouhi-taishaku";
import { ishiHyouji3 } from "./kenri/ishi-hyouji-3";
import { shakka3 } from "./kenri/shakka-3";
import { kubunShoyuu6 } from "./kenri/kubun-shoyuu-6";
import { fudousanTouki5 } from "./kenri/fudousan-touki-5";
import { igon3 } from "./kenri/igon-3";
import { shoumetsuJikou2 } from "./kenri/shoumetsu-jikou-2";
import { fuzaisha2 } from "./kenri/fuzaisha-2";
import { keiyakuSeiritsu2 } from "./kenri/keiyaku-seiritsu-2";
import { saikenshaDaii } from "./kenri/saikensha-daii";
import { sagaiKoui } from "./kenri/sagai-koui";
import { jimuKanri } from "./kenri/jimu-kanri";
import { kiyobun } from "./kenri/kiyobun-tokubetsu-jueki";
import { kaimodoshi } from "./kenri/kaimodoshi";
import { dairiKoui } from "./kenri/dairi-koui";
import { teitoukenKouryoku } from "./kenri/teitouken-kouryoku";
import { bensaiTeikyou } from "./kenri/bensai-teikyou";
import { sousai } from "./kenri/sousai";
import { kinsenSaimu } from "./kenri/kinsen-saimu";
import { kitaku } from "./kenri/kitaku";
import { tenpu } from "./kenri/tenpu";
import { shinkenRiekiSouhan } from "./kenri/shinken-rieki-souhan";
import { bensaiJuutou } from "./kenri/bensai-juutou";
import { kumiai } from "./kenri/kumiai";
import { teikeiYakkan } from "./kenri/teikei-yakkan";
import { daisanshaKeiyaku } from "./kenri/daisansha-keiyaku";
import { benzaiDaii } from "./kenri/benzai-daii";
import { chijouken } from "./kenri/chijouken";
import { souzokuKekkaku } from "./kenri/souzoku-kekkaku";
import { nijuuJouto3 } from "./kenri/nijuu-jouto-3";
import { sagiKyouhaku2 } from "./kenri/sagi-kyouhaku-2";
import { mukenDairi3 } from "./kenri/muken-dairi-3";
import { bukkenHendo2 } from "./kenri/bukken-hendo-2";
import { souzokuTouki2 } from "./kenri/souzoku-touki-2";
import { houteiSouzokubun } from "./kenri/houtei-souzokubun";
import { souzokuShounin2 } from "./kenri/souzoku-shounin-2";
import { sousai2 } from "./kenri/sousai-2";
import { keiyakuFutekigou2 } from "./kenri/keiyaku-futekigou-2";
import { hoshou2 } from "./kenri/hoshou-2";
import { kyouyuu2 } from "./kenri/kyouyuu-2";
import { toshiKeikaku5 } from "./horei/toshi-keikaku-5";
import { nochiHou5 } from "./horei/nochi-hou-5";
import { kukakuSeiri5 } from "./horei/kukaku-seiri-5";
import { moridoKisei5 } from "./horei/morido-kisei-5";
import { kukakuSeiri6 } from "./horei/kukaku-seiri-6";
import { kaihatsuKyoka5 } from "./horei/kaihatsu-kyoka-5";
import { nochiHou6 } from "./horei/nochi-hou-6";
import { chikuKeikaku } from "./horei/chiku-keikaku";
import { hinanShisetsu } from "./horei/hinan-shisetsu";
import { jouReiSeigen2 } from "./horei/jourei-seigen-2";
import { kokudoTodokede5 } from "./horei/kokudo-todokede-5";
import { kukakuSeiri7 } from "./horei/kukaku-seiri-7";
import { kukakuSeiri8 } from "./horei/kukaku-seiri-8";
import { boukaChiiki } from "./horei/bouka-chiiki";
import { ihanKenchiku } from "./horei/ihan-kenchiku";
import { kenchikuKyoutei } from "./horei/kenchiku-kyoutei";
import { kouhakuHou } from "./horei/kouhaku-hou";
import { yuukyuuTochi } from "./horei/yuukyuu-tochi";
import { toshiSakigai } from "./horei/toshi-sakigai";
import { shinsaSeikyuu } from "./horei/shinsa-seikyuu";
import { sonotaHouki2 } from "./horei/sonota-houki-2";
import { kouhakuHou2 } from "./horei/kouhaku-hou-2";
import { yuukyuuTochi2 } from "./horei/yuukyuu-tochi-2";
import { toshiSakigai2 } from "./horei/toshi-sakigai-2";
import { shinsaSeikyuu2 } from "./horei/shinsa-seikyuu-2";
import { koukokuKaishi2 } from "./gyoho/koukoku-kaishi-2";
import { koukokuKisei4 } from "./gyoho/koukoku-kisei-4";
import { chintaiKoukoku3 } from "./gyoho/chintai-koukoku-3";
import { yousekiRitsu2 } from "./horei/youseki-ritsu-2";
import { houteiSouzokubun2 } from "./kenri/houtei-souzokubun-2";
import { saimuFurikou3 } from "./kenri/saimu-furikou-3";
import { seigenKoui3 } from "./kenri/seigen-koui-3";
import { yousekiRitsu3 } from "./horei/youseki-ritsu-3";
import { nijuuJouto4 } from "./kenri/nijuu-jouto-4";
import { houteiSouzokubun3 } from "./kenri/houtei-souzokubun-3";
import { joutoShotoku8 } from "./zei/jouto-shotoku-8";
import { chikaKoji8 } from "./zei/chika-koji-8";
import { tourokuMenkyozei9 } from "./zei/touroku-menkyozei-9";
import { koteiShisanzei8 } from "./zei/kotei-shisanzei-8";
import { fudousanShutokuzei9 } from "./zei/fudousan-shutokuzei-9";
import { inshizei9 } from "./zei/inshizei-9";
import { hoshouKyoukai9 } from "./gyoho/hoshou-kyoukai-9";
import { shidouKensa7 } from "./gyoho/shidou-kensa-7";
import { jimushoAnnaijo9 } from "./gyoho/jimusho-annaijo-9";
import { gyoumuGensoku7 } from "./gyoho/gyoumu-gensoku-7";
import { hoshu5 } from "./gyoho/hoshu-5";
import { kashiTanpoRikou8 } from "./gyoho/kashi-tanpo-rikou-8";
import { takkenshi11 } from "./gyoho/takkenshi-11";
import { sanjunanaJou9 } from "./gyoho/sanjunana-jou-9";
import { baikaiKeiyaku10 } from "./gyoho/baikai-keiyaku-10";
import { baikaiKeiyaku9 } from "./gyoho/baikai-keiyaku-9";
import { menkyoTodokede9 } from "./gyoho/menkyo-todokede-9";
import { menkyo9 } from "./gyoho/menkyo-9";
import { juuyouJikou15 } from "./gyoho/juuyou-jikou-15";
import { juuyouJikou14 } from "./gyoho/juuyou-jikou-14";
import { keihinSochi5 } from "./zei/keihin-sochi-5";
import { zoyozei8 } from "./zei/zoyozei-8";
import { joutoShotoku7 } from "./zei/jouto-shotoku-7";
import { koteiShisanzei7 } from "./zei/kotei-shisanzei-7";
import { fudousanShutokuzei8 } from "./zei/fudousan-shutokuzei-8";
import { inshizei8 } from "./zei/inshizei-8";
import { gyoushaMeibo9 } from "./gyoho/gyousha-meibo-9";
import { menkyoYohi7 } from "./gyoho/menkyo-yohi-7";
import { gyomuKinshi7 } from "./gyoho/gyomu-kinshi-7";
import { tekiyouJogai7 } from "./gyoho/tekiyou-jogai-7";
import { menkyoTodokede8 } from "./gyoho/menkyo-todokede-8";
import { menkyo8 } from "./gyoho/menkyo-8";
import { kantokuShobun8 } from "./gyoho/kantoku-shobun-8";
import { jimushoAnnaijo8 } from "./gyoho/jimusho-annaijo-8";
import { hoshouKyoukai8 } from "./gyoho/hoshou-kyoukai-8";
import { eigyouHoshoukin8 } from "./gyoho/eigyou-hoshoukin-8";
import { sanjunanaJou8 } from "./gyoho/sanjunana-jou-8";
import { baikaiKeiyaku8 } from "./gyoho/baikai-keiyaku-8";
import { takkenshi10 } from "./gyoho/takkenshi-10";
import { juuyouJikou13 } from "./gyoho/juuyou-jikou-13";
import { jutakuLoanKoujo7 } from "./zei/jutaku-loan-koujo-7";
import { kikou7 } from "./zei/kikou-7";
import { tourokuMenkyozei8 } from "./zei/touroku-menkyozei-8";
import { chikaKoji7 } from "./zei/chika-koji-7";
import { mokuzou3 } from "./zei/mokuzou-3";
import { jutakuLoanKoujo6 } from "./zei/jutaku-loan-koujo-6";
import { hachishuSeigen8 } from "./gyoho/hachishu-seigen-8";
import { shoyuukenRyuuho7 } from "./gyoho/shoyuuken-ryuuho-7";
import { koukokuKaishi6 } from "./gyoho/koukoku-kaishi-6";
import { coolingOff7 } from "./gyoho/cooling-off-7";
import { kashiTanpoRikou7 } from "./gyoho/kashi-tanpo-rikou-7";
import { menkyoShou6 } from "./gyoho/menkyo-shou-6";
import { gyoumuGensoku6 } from "./gyoho/gyoumu-gensoku-6";
import { menkyoJouken6 } from "./gyoho/menkyo-jouken-6";
import { chintaiKoukoku7 } from "./gyoho/chintai-koukoku-7";
import { hanshuuhou6 } from "./gyoho/hanshuuhou-6";
import { kanriKanrishaHoushiki6 } from "./gyoho/kanri-kanrisha-houshiki-6";
import { coolingOffHyoushiki6 } from "./gyoho/cooling-off-hyoushiki-6";
import { juugyoushaMeibo6 } from "./gyoho/juugyousha-meibo-6";
import { kyoutakushoSetsumei6 } from "./gyoho/kyoutakusho-setsumei-6";
import { inshizei7 } from "./zei/inshizei-7";
import { zoyozei7 } from "./zei/zoyozei-7";
import { zoyozei6 } from "./zei/zoyozei-6";
import { fudousanShutokuzei7 } from "./zei/fudousan-shutokuzei-7";
import { tourokuMenkyozei7 } from "./zei/touroku-menkyozei-7";
import { inshizei6 } from "./zei/inshizei-6";
import { tekiyouJogai6 } from "./gyoho/tekiyou-jogai-6";
import { shidouKensa6 } from "./gyoho/shidou-kensa-6";
import { juugyoushaHyoushiki7 } from "./gyoho/juugyousha-hyoushiki-7";
import { jimushoAnnaijo7 } from "./gyoho/jimusho-annaijo-7";
import { kantokuShobun7 } from "./gyoho/kantoku-shobun-7";
import { kashiTanpoRikou6 } from "./gyoho/kashi-tanpo-rikou-6";
import { shoyuukenRyuuho6 } from "./gyoho/shoyuuken-ryuuho-6";
import { hachishuSonota7 } from "./gyoho/hachishu-sonota-7";
import { hachishuSeigen7 } from "./gyoho/hachishu-seigen-7";
import { koukokuKisei8 } from "./gyoho/koukoku-kisei-8";
import { gyoushaMeibo8 } from "./gyoho/gyousha-meibo-8";
import { menkyoTodokede7 } from "./gyoho/menkyo-todokede-7";
import { menkyo7 } from "./gyoho/menkyo-7";
import { menkyoYohi6 } from "./gyoho/menkyo-yohi-6";
import { chikaKoji6 } from "./zei/chika-koji-6";
import { keihinSochi4 } from "./zei/keihin-sochi-4";
import { kikou6 } from "./zei/kikou-6";
import { joutoShotoku6 } from "./zei/jouto-shotoku-6";
import { koteiShisanzei6 } from "./zei/kotei-shisanzei-6";
import { fudousanShutokuzei6 } from "./zei/fudousan-shutokuzei-6";
import { sanjunanaJou7 } from "./gyoho/sanjunana-jou-7";
import { baikaiKeiyaku7 } from "./gyoho/baikai-keiyaku-7";
import { sanjunanaJou6 } from "./gyoho/sanjunana-jou-6";
import { takkenshi9 } from "./gyoho/takkenshi-9";
import { takkenshi8 } from "./gyoho/takkenshi-8";
import { takkenshi7 } from "./gyoho/takkenshi-7";
import { coolingOff6 } from "./gyoho/cooling-off-6";
import { gyomuKinshi6 } from "./gyoho/gyomu-kinshi-6";
import { hoshouKyoukai7 } from "./gyoho/hoshou-kyoukai-7";
import { eigyouHoshoukin7 } from "./gyoho/eigyou-hoshoukin-7";
import { juuyouJikou12 } from "./gyoho/juuyou-jikou-12";
import { juuyouJikou11 } from "./gyoho/juuyou-jikou-11";
import { juuyouJikou10 } from "./gyoho/juuyou-jikou-10";
import { juuyouJikou9 } from "./gyoho/juuyou-jikou-9";
import { tourokuMenkyozei6 } from "./zei/touroku-menkyozei-6";
import { sonotaHouki6 } from "./horei/sonota-houki-6";
import { shinsaSeikyuu6 } from "./horei/shinsa-seikyuu-6";
import { kouhakuHou6 } from "./horei/kouhaku-hou-6";
import { kenchikuKyoutei6 } from "./horei/kenchiku-kyoutei-6";
import { shakuchiKyoka5 } from "./kenri/shakuchi-kyoka-5";
import { daisanshaKeiyaku5 } from "./kenri/daisansha-keiyaku-5";
import { tenpu5 } from "./kenri/tenpu-5";
import { senyuuUttae5 } from "./kenri/senyuu-uttae-5";
import { kikanKeisan5 } from "./kenri/kikan-keisan-5";
import { benzaiDaii5 } from "./kenri/benzai-daii-5";
import { bensaiJuutou5 } from "./kenri/bensai-juutou-5";
import { shouhiTaishaku5 } from "./kenri/shouhi-taishaku-5";
import { chijouken5 } from "./kenri/chijouken-5";
import { kitaku5 } from "./kenri/kitaku-5";
import { teitoukenKouryoku5 } from "./kenri/teitouken-kouryoku-5";
import { hachishuSonota6 } from "./gyoho/hachishu-sonota-6";
import { juugyoushaHyoushiki6 } from "./gyoho/juugyousha-hyoushiki-6";
import { menkyo6 } from "./gyoho/menkyo-6";
import { gyomuKinshi5 } from "./gyoho/gyomu-kinshi-5";
import { keihinSochi3 } from "./zei/keihin-sochi-3";
import { boukaChiiki2 } from "./horei/bouka-chiiki-2";
import { moridoKisei6 } from "./horei/morido-kisei-6";
import { kokudoTodokede7 } from "./horei/kokudo-todokede-7";
import { hinanShisetsu2 } from "./horei/hinan-shisetsu-2";
import { joukenKigen6 } from "./kenri/jouken-kigen-6";
import { kumiai5 } from "./kenri/kumiai-5";
import { fudousanTouki6 } from "./kenri/fudousan-touki-6";
import { sentakuSaiken5 } from "./kenri/sentaku-saiken-5";
import { bunkatsuFukabun5 } from "./kenri/bunkatsu-fukabun-5";
import { souzokuninFusonzai5 } from "./kenri/souzokunin-fusonzai-5";
import { haiguushaTankiKyojuu5 } from "./kenri/haiguusha-tanki-kyojuu-5";
import { senyuuKajitsu5 } from "./kenri/senyuu-kajitsu-5";
import { fuufuZaisan5 } from "./kenri/fuufu-zaisan-5";
import { kondou5 } from "./kenri/kondou-5";
import { fuzaisha5 } from "./kenri/fuzaisha-5";
import { kanriKanrishaHoushiki5 } from "./gyoho/kanri-kanrisha-houshiki-5";
import { koukokuKaishi5 } from "./gyoho/koukoku-kaishi-5";
import { kashiTanpoRikou5 } from "./gyoho/kashi-tanpo-rikou-5";
import { eigyouHoshoukin6 } from "./gyoho/eigyou-hoshoukin-6";
import { koteiShisanzei5 } from "./zei/kotei-shisanzei-5";
import { kikou5 } from "./zei/kikou-5";
import { joutoShotoku5 } from "./zei/jouto-shotoku-5";
import { inshizei5 } from "./zei/inshizei-5";
import { fudousanShutokuzei5 } from "./zei/fudousan-shutokuzei-5";
import { chikaKoji5 } from "./zei/chika-koji-5";
import { zoyozei5 } from "./zei/zoyozei-5";
import { tourokuMenkyozei5 } from "./zei/touroku-menkyozei-5";
import { jutakuLoanKoujo5 } from "./zei/jutaku-loan-koujo-5";
import { kokudoTodokede6 } from "./horei/kokudo-todokede-6";
import { kenchikuKakunin5 } from "./horei/kenchiku-kakunin-5";
import { yuukyuuTochi5 } from "./horei/yuukyuu-tochi-5";
import { youtoChiiki5 } from "./horei/youto-chiiki-5";
import { yousekiRitsu5 } from "./horei/youseki-ritsu-5";
import { toshiSakigai5 } from "./horei/toshi-sakigai-5";
import { sonotaHouki5 } from "./horei/sonota-houki-5";
import { shinsaSeikyuu5 } from "./horei/shinsa-seikyuu-5";
import { kouhakuHou5 } from "./horei/kouhaku-hou-5";
import { kenpeiYoseki5 } from "./horei/kenpei-yoseki-5";
import { kenchikuKyoutei5 } from "./horei/kenchiku-kyoutei-5";
import { zouyo5 } from "./kenri/zouyo-5";
import { shoyuushaFumeiTochi5 } from "./kenri/shoyuusha-fumei-tochi-5";
import { shakka5 } from "./kenri/shakka-5";
import { shakuchi5 } from "./kenri/shakuchi-5";
import { souzokuTouki6 } from "./kenri/souzoku-touki-6";
import { shakuchiShakka5 } from "./kenri/shakuchi-shakka-5";
import { nijuuJouto6 } from "./kenri/nijuu-jouto-6";
import { houteiSouzokubun4 } from "./kenri/houtei-souzokubun-4";
import { menkyoShou5 } from "./gyoho/menkyo-shou-5";
import { tekiyouJogai5 } from "./gyoho/tekiyou-jogai-5";
import { hanshuuhou5 } from "./gyoho/hanshuuhou-5";
import { coolingOffHyoushiki5 } from "./gyoho/cooling-off-hyoushiki-5";
import { shoyuukenRyuuho5 } from "./gyoho/shoyuuken-ryuuho-5";
import { juugyoushaMeibo5 } from "./gyoho/juugyousha-meibo-5";
import { chintaiKoukoku6 } from "./gyoho/chintai-koukoku-6";
import { koukokuKisei7 } from "./gyoho/koukoku-kisei-7";
import { kanriKanrishaHoushiki4 } from "./gyoho/kanri-kanrisha-houshiki-4";
import { koukokuKaishi4 } from "./gyoho/koukoku-kaishi-4";
import { kashiTanpoRikou4 } from "./gyoho/kashi-tanpo-rikou-4";
import { hoshu4 } from "./gyoho/hoshu-4";
import { keihinSochi2 } from "./zei/keihin-sochi-2";
import { kikou4 } from "./zei/kikou-4";
import { chikaKoji4 } from "./zei/chika-koji-4";
import { joutoShotoku4 } from "./zei/jouto-shotoku-4";
import { inshizei4 } from "./zei/inshizei-4";
import { koteiShisanzei4 } from "./zei/kotei-shisanzei-4";
import { fudousanShutokuzei4 } from "./zei/fudousan-shutokuzei-4";
import { jutakuLoanKoujo3 } from "./zei/jutaku-loan-koujo-3";
import { zoyozei3 } from "./zei/zoyozei-3";
import { tourokuMenkyozei3 } from "./zei/touroku-menkyozei-3";
import { shinsaSeikyuu4 } from "./horei/shinsa-seikyuu-4";
import { toshiSakigai4 } from "./horei/toshi-sakigai-4";
import { yuukyuuTochi4 } from "./horei/yuukyuu-tochi-4";
import { kouhakuHou4 } from "./horei/kouhaku-hou-4";
import { kenchikuKyoutei4 } from "./horei/kenchiku-kyoutei-4";
import { sonotaHouki4 } from "./horei/sonota-houki-4";
import { kenchikuKakunin4 } from "./horei/kenchiku-kakunin-4";
import { yousekiRitsu4 } from "./horei/youseki-ritsu-4";
import { kenpeiYoseki4 } from "./horei/kenpei-yoseki-4";
import { youtoChiiki4 } from "./horei/youto-chiiki-4";
import { shinkenRiekiSouhan5 } from "./kenri/shinken-rieki-souhan-5";
import { kinsenSaimu5 } from "./kenri/kinsen-saimu-5";
import { sousai5 } from "./kenri/sousai-5";
import { bensaiTeikyou5 } from "./kenri/bensai-teikyou-5";
import { kaimodoshi5 } from "./kenri/kaimodoshi-5";
import { sagaiKoui5 } from "./kenri/sagai-koui-5";
import { saikenshaDaii5 } from "./kenri/saikensha-daii-5";
import { tetsuke5 } from "./kenri/tetsuke-5";
import { saimuHikiuke5 } from "./kenri/saimu-hikiuke-5";
import { houritsuKoui5 } from "./kenri/houritsu-koui-5";
import { bensai5 } from "./kenri/bensai-5";
import { shutokuJikou5 } from "./kenri/shutoku-jikou-5";
import { hyokenDairi5 } from "./kenri/hyoken-dairi-5";
import { kikenFutan5 } from "./kenri/kiken-futan-5";
import { keiyakuFutekigou5 } from "./kenri/keiyaku-futekigou-5";
import { souzokuKekkaku4 } from "./kenri/souzoku-kekkaku-4";
import { teikeiYakkan4 } from "./kenri/teikei-yakkan-4";
import { dairiKoui4 } from "./kenri/dairi-koui-4";
import { kiyobunTokubetsuJueki4 } from "./kenri/kiyobun-tokubetsu-jueki-4";
import { shakuchiKyoka4 } from "./kenri/shakuchi-kyoka-4";
import { kantokuShobun6 } from "./gyoho/kantoku-shobun-6";
import { gyoushaMeibo7 } from "./gyoho/gyousha-meibo-7";
import { menkyoTodokede6 } from "./gyoho/menkyo-todokede-6";
import { hoshouKyoukai6 } from "./gyoho/hoshou-kyoukai-6";
import { eigyouHoshoukin5 } from "./gyoho/eigyou-hoshoukin-5";
import { hachishuSeigen6 } from "./gyoho/hachishu-seigen-6";
import { takkenshi6 } from "./gyoho/takkenshi-6";
import { baikaiKeiyaku6 } from "./gyoho/baikai-keiyaku-6";
import { sanjunanaJou5 } from "./gyoho/sanjunana-jou-5";
import { jimushoAnnaijo6 } from "./gyoho/jimusho-annaijo-6";
import { gyoumuGensoku5 } from "./gyoho/gyoumu-gensoku-5";
import { menkyoJouken5 } from "./gyoho/menkyo-jouken-5";
import { shidouKensa5 } from "./gyoho/shidou-kensa-5";
import { menkyoYohi5 } from "./gyoho/menkyo-yohi-5";
import { koukokuKisei6 } from "./gyoho/koukoku-kisei-6";
import { coolingOff5 } from "./gyoho/cooling-off-5";
import { kyoutakushoSetsumei5 } from "./gyoho/kyoutakusho-setsumei-5";
import { hachishuSonota5 } from "./gyoho/hachishu-sonota-5";
import { juugyoushaHyoushiki5 } from "./gyoho/juugyousha-hyoushiki-5";
import { juugyoushaMeibo4 } from "./gyoho/juugyousha-meibo-4";
import { daisanshaKeiyaku4 } from "./kenri/daisansha-keiyaku-4";
import { songaiBaishou5 } from "./kenri/songai-baishou-5";
import { torikeshiTsuinin5 } from "./kenri/torikeshi-tsuinin-5";
import { tenpu4 } from "./kenri/tenpu-4";
import { kinsenSaimu4 } from "./kenri/kinsen-saimu-4";
import { saikenshaDaii4 } from "./kenri/saikensha-daii-4";
import { tetsuke4 } from "./kenri/tetsuke-4";
import { senyuuUttae4 } from "./kenri/senyuu-uttae-4";
import { kikanKeisan4 } from "./kenri/kikan-keisan-4";
import { keiyakuSeiritsu5 } from "./kenri/keiyaku-seiritsu-5";
import { teitouken5 } from "./kenri/teitouken-5";
import { ishiHyouji5 } from "./kenri/ishi-hyouji-5";
import { mukenDairi5 } from "./kenri/muken-dairi-5";
import { sagiKyouhaku5 } from "./kenri/sagi-kyouhaku-5";
import { setsubiSecchiken5 } from "./kenri/setsubi-secchiken-5";
import { chiekiken5 } from "./kenri/chiekiken-5";
import { sentakuSaiken4 } from "./kenri/sentaku-saiken-4";
import { kondou4 } from "./kenri/kondou-4";
import { zouyo4 } from "./kenri/zouyo-4";
import { nijuuJouto5 } from "./kenri/nijuu-jouto-5";
import { menkyoShou4 } from "./gyoho/menkyo-shou-4";
import { coolingOffHyoushiki4 } from "./gyoho/cooling-off-hyoushiki-4";
import { gyoushaMeibo6 } from "./gyoho/gyousha-meibo-6";
import { menkyoTodokede5 } from "./gyoho/menkyo-todokede-5";
import { kantokuShobun5 } from "./gyoho/kantoku-shobun-5";
import { eigyouHoshoukin4 } from "./gyoho/eigyou-hoshoukin-4";
import { gyoumuGensoku4 } from "./gyoho/gyoumu-gensoku-4";
import { menkyoJouken4 } from "./gyoho/menkyo-jouken-4";
import { shidouKensa4 } from "./gyoho/shidou-kensa-4";
import { hachishuSeigen5 } from "./gyoho/hachishu-seigen-5";
import { takkenshi5 } from "./gyoho/takkenshi-5";
import { menkyo5 } from "./gyoho/menkyo-5";
import { gyomuKinshi4 } from "./gyoho/gyomu-kinshi-4";
import { chintaiKoukoku5 } from "./gyoho/chintai-koukoku-5";
import { shoyuukenRyuuho4 } from "./gyoho/shoyuuken-ryuuho-4";
import { menkyoYohi4 } from "./gyoho/menkyo-yohi-4";
import { koukokuKisei5 } from "./gyoho/koukoku-kisei-5";
import { coolingOff4 } from "./gyoho/cooling-off-4";
import { kyoutakushoSetsumei4 } from "./gyoho/kyoutakusho-setsumei-4";
import { hachishuSonota4 } from "./gyoho/hachishu-sonota-4";
import { neteitouken5 } from "./kenri/neteitouken-5";
import { souzokuShounin5 } from "./kenri/souzoku-shounin-5";
import { saimuFurikou5 } from "./kenri/saimu-furikou-5";
import { saikenJouto5 } from "./kenri/saiken-jouto-5";
import { futouRitoku5 } from "./kenri/futou-ritoku-5";
import { kaijoKouka5 } from "./kenri/kaijo-kouka-5";
import { benzaiDaii4 } from "./kenri/benzai-daii-4";
import { bensaiTeikyou4 } from "./kenri/bensai-teikyou-4";
import { bukkenHendo5 } from "./kenri/bukken-hendo-5";
import { sourinKankei5 } from "./kenri/sourin-kankei-5";
import { souzokuTouki5 } from "./kenri/souzoku-touki-5";
import { rentaiSaimu5 } from "./kenri/rentai-saimu-5";
import { shiyouTaishaku5 } from "./kenri/shiyou-taishaku-5";
import { ukeoiInin5 } from "./kenri/ukeoi-inin-5";
import { fuhouKoui5 } from "./kenri/fuhou-koui-5";
import { kyouyuu5 } from "./kenri/kyouyuu-5";
import { shoumetsuJikou5 } from "./kenri/shoumetsu-jikou-5";
import { chintaishaku5 } from "./kenri/chintaishaku-5";
import { hoshou5 } from "./kenri/hoshou-5";
import { seigenKoui5 } from "./kenri/seigen-koui-5";
import { juugyoushaHyoushiki4 } from "./gyoho/juugyousha-hyoushiki-4";
import { menkyo4 } from "./gyoho/menkyo-4";
import { shakuchi4 } from "./kenri/shakuchi-4";
import { bensai4 } from "./kenri/bensai-4";
import { kikenFutan4 } from "./kenri/kiken-futan-4";
import { bunkatsuFukabun4 } from "./kenri/bunkatsu-fukabun-4";
import { souzokuninFusonzai4 } from "./kenri/souzokunin-fusonzai-4";
import { senyuuKajitsu4 } from "./kenri/senyuu-kajitsu-4";
import { fuufuZaisan4 } from "./kenri/fuufu-zaisan-4";
import { torikeshiTsuinin4 } from "./kenri/torikeshi-tsuinin-4";
import { mukenDairi4 } from "./kenri/muken-dairi-4";
import { daisanshaKeiyaku3 } from "./kenri/daisansha-keiyaku-3";
import { houritsuKoui4 } from "./kenri/houritsu-koui-4";
import { shakuchiShakka4 } from "./kenri/shakuchi-shakka-4";
import { sagiKyouhaku4 } from "./kenri/sagi-kyouhaku-4";
import { ishiHyouji4 } from "./kenri/ishi-hyouji-4";
import { setsubiSecchiken4 } from "./kenri/setsubi-secchiken-4";
import { sentakuSaiken3 } from "./kenri/sentaku-saiken-3";
import { kondou3 } from "./kenri/kondou-3";
import { zouyo3 } from "./kenri/zouyo-3";
import { baikaiKeiyaku5 } from "./gyoho/baikai-keiyaku-5";
import { sanjunanaJou4 } from "./gyoho/sanjunana-jou-4";
import { bensaiJuutou4 } from "./kenri/bensai-juutou-4";
import { kaimodoshi4 } from "./kenri/kaimodoshi-4";
import { shouhiTaishaku4 } from "./kenri/shouhi-taishaku-4";
import { saimuHikiuke4 } from "./kenri/saimu-hikiuke-4";
import { chijouken4 } from "./kenri/chijouken-4";
import { kitaku4 } from "./kenri/kitaku-4";
import { teitoukenKouryoku4 } from "./kenri/teitouken-kouryoku-4";
import { sagaiKoui4 } from "./kenri/sagai-koui-4";
import { joukenKigen5 } from "./kenri/jouken-kigen-5";
import { hoshou4 } from "./kenri/hoshou-4";
import { keiyakuFutekigou4 } from "./kenri/keiyaku-futekigou-4";
import { haiguushaTankiKyojuu4 } from "./kenri/haiguusha-tanki-kyojuu-4";
import { songaiBaishou4 } from "./kenri/songai-baishou-4";
import { souzokuTouki4 } from "./kenri/souzoku-touki-4";
import { bukkenHendo4 } from "./kenri/bukken-hendo-4";
import { keiyakuSeiritsu4 } from "./kenri/keiyaku-seiritsu-4";
import { shoyuushaFumeiTochi4 } from "./kenri/shoyuusha-fumei-tochi-4";
import { chiekiken4 } from "./kenri/chiekiken-4";
import { shinkenRiekiSouhan4 } from "./kenri/shinken-rieki-souhan-4";
import { tekiyouJogai4 } from "./gyoho/tekiyou-jogai-4";
import { gyoushaMeibo5 } from "./gyoho/gyousha-meibo-5";
import { menkyoTodokede4 } from "./gyoho/menkyo-todokede-4";
import { kaijoKouka4 } from "./kenri/kaijo-kouka-4";
import { sousai4 } from "./kenri/sousai-4";
import { isanBunkatsu4 } from "./kenri/isan-bunkatsu-4";
import { souzokuShounin4 } from "./kenri/souzoku-shounin-4";
import { fuzaisha4 } from "./kenri/fuzaisha-4";
import { shakka4 } from "./kenri/shakka-4";
import { shiyouTaishaku4 } from "./kenri/shiyou-taishaku-4";
import { shutokuJikou4 } from "./kenri/shutoku-jikou-4";
import { ukeoiInin4 } from "./kenri/ukeoi-inin-4";
import { hyokenDairi4 } from "./kenri/hyoken-dairi-4";
import { saikenJouto4 } from "./kenri/saiken-jouto-4";
import { fuhouKoui4 } from "./kenri/fuhou-koui-4";
import { shoumetsuJikou4 } from "./kenri/shoumetsu-jikou-4";
import { chintaishaku4 } from "./kenri/chintaishaku-4";
import { saimuFurikou4 } from "./kenri/saimu-furikou-4";
import { seigenKoui4 } from "./kenri/seigen-koui-4";
import { neteitouken4 } from "./kenri/neteitouken-4";
import { kyouyuu4 } from "./kenri/kyouyuu-4";
import { rentaiSaimu4 } from "./kenri/rentai-saimu-4";
import { kantokuShobun4 } from "./gyoho/kantoku-shobun-4";
import { kumiai4 } from "./kenri/kumiai-4";
import { kinsenSaimu3 } from "./kenri/kinsen-saimu-3";
import { teikeiYakkan3 } from "./kenri/teikei-yakkan-3";
import { bensaiTeikyou3 } from "./kenri/bensai-teikyou-3";
import { chintaiKoukoku4 } from "./gyoho/chintai-koukoku-4";
import { bensaiJuutou3 } from "./kenri/bensai-juutou-3";
import { futouRitoku4 } from "./kenri/futou-ritoku-4";
import { bunkatsuFukabun3 } from "./kenri/bunkatsu-fukabun-3";
import { joukenKigen4 } from "./kenri/jouken-kigen-4";
import { benzaiDaii3 } from "./kenri/benzai-daii-3";
import { chijouken3 } from "./kenri/chijouken-3";
import { shakuchiKyoka3 } from "./kenri/shakuchi-kyoka-3";
import { souzokuKekkaku3 } from "./kenri/souzoku-kekkaku-3";
import { songaiBaishou3 } from "./kenri/songai-baishou-3";
import { souzokuninFusonzai3 } from "./kenri/souzokunin-fusonzai-3";
import { kiyobunTokubetsuJueki3 } from "./kenri/kiyobun-tokubetsu-jueki-3";
import { keiyakuFutekigou3 } from "./kenri/keiyaku-futekigou-3";
import { setsubiSecchiken3 } from "./kenri/setsubi-secchiken-3";
import { neteitouken3 } from "./kenri/neteitouken-3";
import { fuufuZaisan3 } from "./kenri/fuufu-zaisan-3";
import { senyuuKajitsu3 } from "./kenri/senyuu-kajitsu-3";
import { kitaku3 } from "./kenri/kitaku-3";
import { tenpu3 } from "./kenri/tenpu-3";
import { shinkenRiekiSouhan3 } from "./kenri/shinken-rieki-souhan-3";
import { kumiai3 } from "./kenri/kumiai-3";
import { haiguushaTankiKyojuu3 } from "./kenri/haiguusha-tanki-kyojuu-3";
import { kikanKeisan3 } from "./kenri/kikan-keisan-3";
import { senyuuUttae3 } from "./kenri/senyuu-uttae-3";
import { isanBunkatsu3 } from "./kenri/isan-bunkatsu-3";
import { dairiKoui3 } from "./kenri/dairi-koui-3";
import { teitoukenKouryoku3 } from "./kenri/teitouken-kouryoku-3";
import { shouhiTaishaku3 } from "./kenri/shouhi-taishaku-3";
import { saikenshaDaii3 } from "./kenri/saikensha-daii-3";
import { sagaiKoui3 } from "./kenri/sagai-koui-3";
import { kaimodoshi3 } from "./kenri/kaimodoshi-3";
import { gyoumuGensoku3 } from "./gyoho/gyoumu-gensoku-3";
import { fuzaisha3 } from "./kenri/fuzaisha-3";
import { keiyakuSeiritsu3 } from "./kenri/keiyaku-seiritsu-3";
import { houritsuKoui3 } from "./kenri/houritsu-koui-3";
import { saimuHikiuke3 } from "./kenri/saimu-hikiuke-3";
import { souzokuShounin3 } from "./kenri/souzoku-shounin-3";
import { sourinKankei4 } from "./kenri/sourin-kankei-4";
import { shoyuushaFumeiTochi3 } from "./kenri/shoyuusha-fumei-tochi-3";
import { joukenKigen3 } from "./kenri/jouken-kigen-3";
import { futouRitoku3 } from "./kenri/futou-ritoku-3";
import { sonotaHouki3 } from "./horei/sonota-houki-3";
import { shutokuJikou3 } from "./kenri/shutoku-jikou-3";
import { shiyouTaishaku3 } from "./kenri/shiyou-taishaku-3";
import { shakuchi3 } from "./kenri/shakuchi-3";
import { bensai3 } from "./kenri/bensai-3";
import { chiekiken3 } from "./kenri/chiekiken-3";
import { shoumetsuJikou3 } from "./kenri/shoumetsu-jikou-3";
import { kyouyuu3 } from "./kenri/kyouyuu-3";
import { fuhouKoui3 } from "./kenri/fuhou-koui-3";
import { saikenJouto3 } from "./kenri/saiken-jouto-3";
import { ukeoiInin3 } from "./kenri/ukeoi-inin-3";
import { shakuchiShakka3 } from "./kenri/shakuchi-shakka-3";
import { bukkenHendo3 } from "./kenri/bukken-hendo-3";
import { yuukyuuTochi3 } from "./horei/yuukyuu-tochi-3";
import { toshiSakigai3 } from "./horei/toshi-sakigai-3";
import { sagiKyouhaku3 } from "./kenri/sagi-kyouhaku-3";
import { koukokuKaishi3 } from "./gyoho/koukoku-kaishi-3";
import { tekiyouJogai3 } from "./gyoho/tekiyou-jogai-3";
import { shidouKensa3 } from "./gyoho/shidou-kensa-3";
import { kouhakuHou3 } from "./horei/kouhaku-hou-3";
import { shinsaSeikyuu3 } from "./horei/shinsa-seikyuu-3";
import { hoshou3 } from "./kenri/hoshou-3";
import { kaijoKouka3 } from "./kenri/kaijo-kouka-3";
import { torikeshiTsuinin3 } from "./kenri/torikeshi-tsuinin-3";
import { rentaiSaimu3 } from "./kenri/rentai-saimu-3";
import { menkyoShou3 } from "./gyoho/menkyo-shou-3";
import { menkyoJouken3 } from "./gyoho/menkyo-jouken-3";
import { gyoushaMeibo4 } from "./gyoho/gyousha-meibo-4";
import { tetsuke3 } from "./kenri/tetsuke-3";
import { sousai3 } from "./kenri/sousai-3";
import { kenchikuKyoutei3 } from "./horei/kenchiku-kyoutei-3";
import { kenpeiYoseki3 } from "./horei/kenpei-yoseki-3";
import { fudousanShutokuzei3 } from "./zei/fudousan-shutokuzei-3";
import { hyokenDairi3 } from "./kenri/hyoken-dairi-3";
import { shoyuukenRyuuho3 } from "./gyoho/shoyuuken-ryuuho-3";
import { kanriKanrishaHoushiki3 } from "./gyoho/kanri-kanrisha-houshiki-3";
import { kikenFutan3 } from "./kenri/kiken-futan-3";
import { kikou3 } from "./zei/kikou-3";
import { youtoChiiki3 } from "./horei/youto-chiiki-3";
import { menkyoYohi3 } from "./gyoho/menkyo-yohi-3";
import { coolingOffHyoushiki3 } from "./gyoho/cooling-off-hyoushiki-3";
import { hachishuSonota3 } from "./gyoho/hachishu-sonota-3";
import { kyoutakushoSetsumei3 } from "./gyoho/kyoutakusho-setsumei-3";
import { juugyoushaHyoushiki3 } from "./gyoho/juugyousha-hyoushiki-3";
import { menkyoTodokede3 } from "./gyoho/menkyo-todokede-3";
import { souzokuTouki3 } from "./kenri/souzoku-touki-3";
import { tochi2 } from "./zei/tochi-2";
import { zoyozei2 } from "./zei/zoyozei-2";
import { jutakuLoanKoujo2 } from "./zei/jutaku-loan-koujo-2";
import { menkyo3 } from "./gyoho/menkyo-3";
import { kantokuShobun3 } from "./gyoho/kantoku-shobun-3";
import { yousekiRitsu } from "./horei/youseki-ritsu";
import { kenchikuKyoutei2 } from "./horei/kenchiku-kyoutei-2";
import { kanteiHyouka3 } from "./zei/kantei-hyouka-3";
import { chikaKoji3 } from "./zei/chika-koji-3";
import { tourokuMenkyozei2 } from "./zei/touroku-menkyozei-2";
import { joutoShotoku3 } from "./zei/jouto-shotoku-3";
import { keihinHyoujihou2 } from "./zei/keihin-hyoujihou-2";
import { inshizeiNoufu } from "./zei/inshizei-noufu";
import { keihinSochi } from "./zei/keihin-sochi";
import { joutoSonshitsu } from "./zei/jouto-sonshitsu";
import { mokuzou } from "./zei/mokuzou";
import { rcTekkotsu } from "./zei/rc-tekkotsu";
import { eigyouHoshoukin3 } from "./gyoho/eigyou-hoshoukin-3";
import { hoshouKyoukai4 } from "./gyoho/hoshou-kyoukai-4";
import { hoshouKyoukai5 } from "./gyoho/hoshou-kyoukai-5";
import { juuyouJikou7 } from "./gyoho/juuyou-jikou-7";
import { juuyouJikou8 } from "./gyoho/juuyou-jikou-8";
import { shidouKensa } from "./gyoho/shidou-kensa";
import { tekiyouJogai } from "./gyoho/tekiyou-jogai";
import { menkyoJouken } from "./gyoho/menkyo-jouken";
import { gyoumuGensoku } from "./gyoho/gyoumu-gensoku";
import { menkyoShou } from "./gyoho/menkyo-shou";
import { shidouKensa2 } from "./gyoho/shidou-kensa-2";
import { tekiyouJogai2 } from "./gyoho/tekiyou-jogai-2";
import { menkyoJouken2 } from "./gyoho/menkyo-jouken-2";
import { gyoumuGensoku2 } from "./gyoho/gyoumu-gensoku-2";
import { menkyoShou2 } from "./gyoho/menkyo-shou-2";
import { koukokuKisei3 } from "./gyoho/koukoku-kisei-3";
import { menkyoYohi2 } from "./gyoho/menkyo-yohi-2";
import { chintaiKoukoku2 } from "./gyoho/chintai-koukoku-2";
import { menkyoTodokede2 } from "./gyoho/menkyo-todokede-2";
import { kyoutakushoSetsumei2 } from "./gyoho/kyoutakusho-setsumei-2";
import { gyoushaMeibo3 } from "./gyoho/gyousha-meibo-3";
import { juugyoushaMeibo3 } from "./gyoho/juugyousha-meibo-3";

/**
 * 全問題(生データ)。既存の順序(q1〜q6)は履歴キーやスコアリングが配列
 * インデックスに依存するため崩さない。新規問題は末尾に追記する
 * (既存インデックスを動かさない)。
 */
const RAW_QUESTIONS: Question[] = [
  nijuuJouto,
  sagiKyouhaku,
  mukenDairi,
  coolingOff,
  hoshu,
  koukokuKisei,
  youtoChiiki,
  kaihatsuKyoka,
  kenpeiYoseki,
  yosekiCalc,
  chintaiKoukoku,
  juuyouJikou,
  sanjunanaJou,
  baikaiKeiyaku,
  menkyo,
  takkenshi,
  hachishuSeigen,
  ishiHyouji,
  shakuchiShakka,
  teitouken,
  bukkenHendo,
  souzokuTouki,
  souzokubun,
  nochiHou,
  kokudoTodokede,
  moridoKisei,
  fudousanShutokuzei,
  koteiShisanzei,
  inshizei,
  chikaKoji,
  eigyouHoshoukin,
  hoshouKyoukai,
  jimushoAnnaijo,
  kantokuShobun,
  kashiTanpoRikou,
  hachishuSonota,
  kyoutakushoSetsumei,
  juugyoushaHyoushiki,
  seigenKoui,
  keiyakuFutekigou,
  saimuFurikou,
  hoshouRentai,
  chintaishaku,
  shoumetsuJikou,
  kyouyuu,
  fudousanTouki,
  kenchikuKakunin,
  toshiKeikaku,
  shudanKitei,
  kukakuSeiri,
  tourokuMenkyozei,
  joutoShotoku,
  kanteiHyouka,
  kikou,
  tochi,
  tatemono,
  keihinHyoujihou,
  kubunShoyuu,
  fuhouKoui,
  saikenJouto,
  kikenFutan,
  igonIryubun,
  hyokenDairi,
  ukeoiInin,
  menkyoYohi,
  shutokuJikou,
  shiyouTaishaku,
  rentaiSaimu,
  tantaiKitei,
  shakuchi,
  shakka,
  menkyoTodokede,
  koukokuKaishi,
  gyoushaMeibo,
  juugyoushaMeibo,
  shoyuukenRyuuho,
  zoyozei,
  coolingOffHyoushiki,
  bensai,
  juuyouJikou2,
  sanjunanaJou2,
  hachishuSeigen2,
  baikaiKeiyaku2,
  hoshu2,
  coolingOff2,
  menkyo2,
  takkenshi2,
  hoshouKyoukai2,
  kantokuShobun2,
  kanriKanrishaHoushiki,
  kaihatsuKyoka2,
  nochiHou2,
  kokudoTodokede2,
  hanshuuhou,
  youtoChiiki2,
  kenpeiYoseki2,
  toshiKeikaku2,
  tantaiKitei2,
  shudanKitei2,
  moridoKisei2,
  kukakuSeiri2,
  rentaiSaimu2,
  chintaishaku2,
  souzokubun2,
  ishiHyouji2,
  hyokenDairi2,
  teitouken2,
  fudousanTouki2,
  kubunShoyuu2,
  koteiShisanzei2,
  joutoShotoku2,
  chikaKoji2,
  kikou2,
  hanshuuhou2,
  kanriKanrishaHoushiki2,
  coolingOffHyoushiki2,
  hachishuSonota2,
  shoyuukenRyuuho2,
  jimushoAnnaijo2,
  juugyoushaHyoushiki2,
  juugyoushaMeibo2,
  kashiTanpoRikou2,
  toukei,
  toukei2,
  sourinKankei,
  chiekiken,
  setsubiSecchiken,
  gyomuKinshi,
  gyomuKinshi2,
  shoyuushaFumeiTochi,
  tanpoBukken,
  sonotaHouki,
  tanpoBukken2,
  tanpoBukken3,
  tanpoBukken4,
  tanpoBukken5,
  tanpoBukken6,
  tanpoBukken7,
  tanpoBukken8,
  tanpoBukken9,
  joukenKigen,
  futouRitoku,
  zouyo,
  kigen,
  jikoKeiyaku,
  teitouken3,
  jutakuLoanKoujo,
  hoshu3,
  hoshuChintai,
  hoshuBaibaiSoho,
  hoshuTeirenAkiya,
  hoshuMenzei,
  kenpeiCalc,
  kenpeiCalc2,
  yosekiCalc2,
  yosekiCalc3,
  eigyouHoshoukinCalc,
  hoshouKyoukaiCalc,
  hoshouKyoukaiCalc2,
  souzokubun3,
  souzokubun4,
  souzokubun5,
  koukokuKaishiSpot,
  shutokuzeiCalc,
  shutokuzeiCalc2,
  koteiShisanzeiCalc,
  koteiShisanzeiCalc2,
  juuyouJikou3,
  sanjunanaJou3,
  baikaiKeiyaku3,
  hachishuSeigen3,
  jimushoAnnaijo3,
  kashiTanpoRikou3,
  hanshuuhou3,
  fuzaisha,
  juuyouJikou4,
  kondou,
  hachishuSeigen4,
  baikaiKeiyaku4,
  sanjugoSanjunanaShiwake,
  jimushoAnnaijo4,
  jimushoAnnaijo5,
  takkenshi3,
  juuyouJikou5,
  juuyouJikou6,
  eigyouHoshoukin2,
  hoshouKyoukai3,
  gyomuKinshi3,
  coolingOff3,
  hitoNoShi,
  hoshuNagaiAkiya,
  takkenshi4,
  hanshuuhou4,
  fudousanTouki3,
  kubunShoyuu3,
  shakka2,
  shutokuJikou2,
  seigenKoui2,
  keiyakuSeiritsu,
  igon2,
  kubunShoyuu4,
  fudousanTouki4,
  houritsuKoui,
  saimuHikiuke,
  rikouChitai,
  kikanKeisan,
  senyuuUttae,
  kubunShoyuu5,
  neteitouken,
  tetsuke,
  souzokuShounin,
  isanBunkatsu,
  shakuchiKyoka,
  moridoKisei3,
  kukakuSeiri3,
  kaihatsuKyoka3,
  nochiHou3,
  kokudoTodokede3,
  toshiKeikaku3,
  tantaiKitei3,
  joureiSeigen,
  moridoKisei4,
  kaihatsuKyoka4,
  kukakuSeiri4,
  nochiHou4,
  kokudoTodokede4,
  kenchikuKakunin2,
  toshiKeikaku4,
  fudousanShutokuzei2,
  koteiShisanzei3,
  inshizei2,
  inshizei3,
  kanteiHyouka2,
  shouhiTaishaku,
  toshiKeikaku5,
  nochiHou5,
  kukakuSeiri5,
  kanteiHyouka3,
  chikaKoji3,
  tourokuMenkyozei2,
  joutoShotoku3,
  keihinHyoujihou2,
  eigyouHoshoukin3,
  hoshouKyoukai4,
  hoshouKyoukai5,
  juuyouJikou7,
  juuyouJikou8,
  moridoKisei5,
  kukakuSeiri6,
  kaihatsuKyoka5,
  nochiHou6,
  chikuKeikaku,
  ishiHyouji3,
  shakka3,
  kubunShoyuu6,
  fudousanTouki5,
  igon3,
  hinanShisetsu,
  jouReiSeigen2,
  kokudoTodokede5,
  kukakuSeiri7,
  kukakuSeiri8,
  shoumetsuJikou2,
  fuzaisha2,
  keiyakuSeiritsu2,
  boukaChiiki,
  ihanKenchiku,
  saikenshaDaii,
  sagaiKoui,
  jimuKanri,
  kiyobun,
  kaimodoshi,
  dairiKoui,
  teitoukenKouryoku,
  bensaiTeikyou,
  sousai,
  kinsenSaimu,
  kenchikuKyoutei,
  kouhakuHou,
  yuukyuuTochi,
  toshiSakigai,
  shinsaSeikyuu,
  kitaku,
  tenpu,
  shinkenRiekiSouhan,
  bensaiJuutou,
  kumiai,
  teikeiYakkan,
  daisanshaKeiyaku,
  benzaiDaii,
  chijouken,
  souzokuKekkaku,
  shidouKensa,
  tekiyouJogai,
  menkyoJouken,
  gyoumuGensoku,
  menkyoShou,
  inshizeiNoufu,
  keihinSochi,
  joutoSonshitsu,
  mokuzou,
  rcTekkotsu,
  nijuuJouto3,
  sagiKyouhaku2,
  koukokuKisei3,
  menkyoYohi2,
  yousekiRitsu,
  mukenDairi3,
  chintaiKoukoku2,
  bukkenHendo2,
  souzokuTouki2,
  houteiSouzokubun,
  souzokuShounin2,
  sousai2,
  menkyoTodokede2,
  kyoutakushoSetsumei2,
  kenchikuKyoutei2,
  keiyakuFutekigou2,
  hoshou2,
  kyouyuu2,
  gyoushaMeibo3,
  juugyoushaMeibo3,
  sourinKankei2,
  teitouken4,
  torikeshiTsuinin,
  kaijoKouka,
  chintaishakuChii,
  fuufuZaisan,
  senyuuKajitsu,
  songaiBaishou,
  sourinKankei3,
  haiguushaTankiKyojuu,
  souzokuninFusonzai,
  izouKouryoku,
  igonShikkousha,
  fuhouKoui2,
  bunkatsuFukabun,
  igonHoushiki,
  ininHoushuu,
  shiyouTaishaku2,
  shouhiTaishaku2,
  sentakuSaiken,
  zouyo2,
  chiekiken2,
  kitaku2,
  sagaiKoui2,
  kumiai2,
  teikeiYakkan2,
  benzaiDaii2,
  souzokuKekkaku2,
  dairiKoui2,
  bensaiTeikyou2,
  shakuchiShakka2,
  saikenJouto2,
  kikenFutan2,
  shakuchi2,
  bensai2,
  setsubiSecchiken2,
  kondou2,
  houritsuKoui2,
  saimuHikiuke2,
  isanBunkatsu2,
  shoyuushaFumeiTochi2,
  kikanKeisan2,
  senyuuUttae2,
  neteitouken2,
  tetsuke2,
  shakuchiKyoka2,
  saikenshaDaii2,
  kiyobunTokubetsuJueki2,
  kaimodoshi2,
  teitoukenKouryoku2,
  kinsenSaimu2,
  tenpu2,
  shinkenRiekiSouhan2,
  bensaiJuutou2,
  daisanshaKeiyaku2,
  chijouken2,
  torikeshiTsuinin2,
  kaijoKouka2,
  fuufuZaisan2,
  senyuuKajitsu2,
  songaiBaishou2,
  haiguushaTankiKyojuu2,
  souzokuninFusonzai2,
  bunkatsuFukabun2,
  sentakuSaiken2,
  shidouKensa2,
  tekiyouJogai2,
  menkyoJouken2,
  gyoumuGensoku2,
  menkyoShou2,
  sonotaHouki2,
  kouhakuHou2,
  yuukyuuTochi2,
  toshiSakigai2,
  shinsaSeikyuu2,
  koukokuKaishi2,
  koukokuKisei4,
  chintaiKoukoku3,
  yousekiRitsu2,
  houteiSouzokubun2,
  tochi2,
  zoyozei2,
  jutakuLoanKoujo2,
  menkyo3,
  kantokuShobun3,
  hachishuSonota3,
  kyoutakushoSetsumei3,
  juugyoushaHyoushiki3,
  menkyoTodokede3,
  souzokuTouki3,
  kikenFutan3,
  kikou3,
  youtoChiiki3,
  menkyoYohi3,
  coolingOffHyoushiki3,
  kenpeiYoseki3,
  fudousanShutokuzei3,
  hyokenDairi3,
  shoyuukenRyuuho3,
  kanriKanrishaHoushiki3,
  menkyoJouken3,
  gyoushaMeibo4,
  tetsuke3,
  sousai3,
  kenchikuKyoutei3,
  hoshou3,
  kaijoKouka3,
  torikeshiTsuinin3,
  rentaiSaimu3,
  menkyoShou3,
  koukokuKaishi3,
  tekiyouJogai3,
  shidouKensa3,
  kouhakuHou3,
  shinsaSeikyuu3,
  shakuchiShakka3,
  bukkenHendo3,
  yuukyuuTochi3,
  toshiSakigai3,
  sagiKyouhaku3,
  saimuFurikou3,
  seigenKoui3,
  yousekiRitsu3,
  nijuuJouto4,
  houteiSouzokubun3,
  shoumetsuJikou3,
  kyouyuu3,
  fuhouKoui3,
  saikenJouto3,
  ukeoiInin3,
  shutokuJikou3,
  shiyouTaishaku3,
  shakuchi3,
  bensai3,
  chiekiken3,
  sourinKankei4,
  shoyuushaFumeiTochi3,
  joukenKigen3,
  futouRitoku3,
  sonotaHouki3,
  fuzaisha3,
  keiyakuSeiritsu3,
  houritsuKoui3,
  saimuHikiuke3,
  souzokuShounin3,
  shouhiTaishaku3,
  saikenshaDaii3,
  sagaiKoui3,
  kaimodoshi3,
  gyoumuGensoku3,
  kikanKeisan3,
  senyuuUttae3,
  isanBunkatsu3,
  dairiKoui3,
  teitoukenKouryoku3,
  kitaku3,
  tenpu3,
  shinkenRiekiSouhan3,
  kumiai3,
  haiguushaTankiKyojuu3,
  keiyakuFutekigou3,
  setsubiSecchiken3,
  neteitouken3,
  fuufuZaisan3,
  senyuuKajitsu3,
  shakuchiKyoka3,
  souzokuKekkaku3,
  songaiBaishou3,
  souzokuninFusonzai3,
  kiyobunTokubetsuJueki3,
  futouRitoku4,
  bunkatsuFukabun3,
  joukenKigen4,
  benzaiDaii3,
  chijouken3,
  kinsenSaimu3,
  teikeiYakkan3,
  bensaiTeikyou3,
  chintaiKoukoku4,
  bensaiJuutou3,
  neteitouken4,
  kyouyuu4,
  rentaiSaimu4,
  kantokuShobun4,
  kumiai4,
  seigenKoui4,
  saimuFurikou4,
  chintaishaku4,
  shoumetsuJikou4,
  fuhouKoui4,
  saikenJouto4,
  hyokenDairi4,
  ukeoiInin4,
  shutokuJikou4,
  shiyouTaishaku4,
  shakka4,
  fuzaisha4,
  souzokuShounin4,
  isanBunkatsu4,
  sousai4,
  kaijoKouka4,
  menkyoTodokede4,
  gyoushaMeibo5,
  tekiyouJogai4,
  shinkenRiekiSouhan4,
  chiekiken4,
  shoyuushaFumeiTochi4,
  keiyakuSeiritsu4,
  bukkenHendo4,
  souzokuTouki4,
  songaiBaishou4,
  haiguushaTankiKyojuu4,
  keiyakuFutekigou4,
  hoshou4,
  joukenKigen5,
  sagaiKoui4,
  teitoukenKouryoku4,
  kitaku4,
  chijouken4,
  saimuHikiuke4,
  shouhiTaishaku4,
  kaimodoshi4,
  bensaiJuutou4,
  sanjunanaJou4,
  baikaiKeiyaku5,
  zouyo3,
  kondou3,
  sentakuSaiken3,
  setsubiSecchiken4,
  ishiHyouji4,
  sagiKyouhaku4,
  shakuchiShakka4,
  houritsuKoui4,
  daisanshaKeiyaku3,
  mukenDairi4,
  torikeshiTsuinin4,
  fuufuZaisan4,
  senyuuKajitsu4,
  souzokuninFusonzai4,
  bunkatsuFukabun4,
  kikenFutan4,
  bensai4,
  shakuchi4,
  menkyo4,
  juugyoushaHyoushiki4,
  seigenKoui5,
  hoshou5,
  chintaishaku5,
  shoumetsuJikou5,
  kyouyuu5,
  fuhouKoui5,
  ukeoiInin5,
  shiyouTaishaku5,
  rentaiSaimu5,
  souzokuTouki5,
  sourinKankei5,
  bukkenHendo5,
  bensaiTeikyou4,
  benzaiDaii4,
  kaijoKouka5,
  futouRitoku5,
  saikenJouto5,
  saimuFurikou5,
  souzokuShounin5,
  neteitouken5,
  hachishuSonota4,
  kyoutakushoSetsumei4,
  coolingOff4,
  koukokuKisei5,
  menkyoYohi4,
  shoyuukenRyuuho4,
  chintaiKoukoku5,
  gyomuKinshi4,
  menkyo5,
  takkenshi5,
  hachishuSeigen5,
  shidouKensa4,
  menkyoJouken4,
  gyoumuGensoku4,
  eigyouHoshoukin4,
  kantokuShobun5,
  menkyoTodokede5,
  gyoushaMeibo6,
  coolingOffHyoushiki4,
  menkyoShou4,
  nijuuJouto5,
  zouyo4,
  kondou4,
  sentakuSaiken4,
  chiekiken5,
  setsubiSecchiken5,
  sagiKyouhaku5,
  mukenDairi5,
  ishiHyouji5,
  teitouken5,
  keiyakuSeiritsu5,
  kikanKeisan4,
  senyuuUttae4,
  tetsuke4,
  saikenshaDaii4,
  kinsenSaimu4,
  tenpu4,
  torikeshiTsuinin5,
  songaiBaishou5,
  daisanshaKeiyaku4,
  juugyoushaMeibo4,
  juugyoushaHyoushiki5,
  hachishuSonota5,
  kyoutakushoSetsumei5,
  coolingOff5,
  koukokuKisei6,
  menkyoYohi5,
  shidouKensa5,
  menkyoJouken5,
  gyoumuGensoku5,
  jimushoAnnaijo6,
  sanjunanaJou5,
  baikaiKeiyaku6,
  takkenshi6,
  hachishuSeigen6,
  eigyouHoshoukin5,
  hoshouKyoukai6,
  menkyoTodokede6,
  gyoushaMeibo7,
  kantokuShobun6,
  shakuchiKyoka4,
  kiyobunTokubetsuJueki4,
  dairiKoui4,
  teikeiYakkan4,
  souzokuKekkaku4,
  keiyakuFutekigou5,
  kikenFutan5,
  hyokenDairi5,
  shutokuJikou5,
  bensai5,
  houritsuKoui5,
  saimuHikiuke5,
  tetsuke5,
  saikenshaDaii5,
  sagaiKoui5,
  kaimodoshi5,
  bensaiTeikyou5,
  sousai5,
  kinsenSaimu5,
  shinkenRiekiSouhan5,
  youtoChiiki4,
  kenpeiYoseki4,
  yousekiRitsu4,
  kenchikuKakunin4,
  sonotaHouki4,
  kenchikuKyoutei4,
  kouhakuHou4,
  yuukyuuTochi4,
  toshiSakigai4,
  shinsaSeikyuu4,
  tourokuMenkyozei3,
  zoyozei3,
  jutakuLoanKoujo3,
  fudousanShutokuzei4,
  koteiShisanzei4,
  inshizei4,
  joutoShotoku4,
  chikaKoji4,
  kikou4,
  keihinSochi2,
  hoshu4,
  kashiTanpoRikou4,
  koukokuKaishi4,
  kanriKanrishaHoushiki4,
  koukokuKisei7,
  chintaiKoukoku6,
  juugyoushaMeibo5,
  shoyuukenRyuuho5,
  coolingOffHyoushiki5,
  hanshuuhou5,
  tekiyouJogai5,
  menkyoShou5,
  houteiSouzokubun4,
  nijuuJouto6,
  shakuchiShakka5,
  souzokuTouki6,
  shakuchi5,
  shakka5,
  shoyuushaFumeiTochi5,
  zouyo5,
  kenchikuKyoutei5,
  kenpeiYoseki5,
  kouhakuHou5,
  shinsaSeikyuu5,
  sonotaHouki5,
  toshiSakigai5,
  yousekiRitsu5,
  youtoChiiki5,
  yuukyuuTochi5,
  kenchikuKakunin5,
  kokudoTodokede6,
  jutakuLoanKoujo5,
  tourokuMenkyozei5,
  zoyozei5,
  chikaKoji5,
  fudousanShutokuzei5,
  inshizei5,
  joutoShotoku5,
  kikou5,
  koteiShisanzei5,
  eigyouHoshoukin6,
  kashiTanpoRikou5,
  koukokuKaishi5,
  kanriKanrishaHoushiki5,
  fuzaisha5,
  kondou5,
  fuufuZaisan5,
  senyuuKajitsu5,
  haiguushaTankiKyojuu5,
  souzokuninFusonzai5,
  bunkatsuFukabun5,
  sentakuSaiken5,
  fudousanTouki6,
  kumiai5,
  joukenKigen6,
  hinanShisetsu2,
  kokudoTodokede7,
  moridoKisei6,
  boukaChiiki2,
  keihinSochi3,
  gyomuKinshi5,
  menkyo6,
  juugyoushaHyoushiki6,
  hachishuSonota6,
  teitoukenKouryoku5,
  kitaku5,
  chijouken5,
  shouhiTaishaku5,
  bensaiJuutou5,
  benzaiDaii5,
  kikanKeisan5,
  senyuuUttae5,
  tenpu5,
  daisanshaKeiyaku5,
  shakuchiKyoka5,
  kenchikuKyoutei6,
  kouhakuHou6,
  shinsaSeikyuu6,
  sonotaHouki6,
  tourokuMenkyozei6,
  juuyouJikou9,
  juuyouJikou10,
  juuyouJikou11,
  juuyouJikou12,
  eigyouHoshoukin7,
  hoshouKyoukai7,
  gyomuKinshi6,
  coolingOff6,
  takkenshi7,
  takkenshi8,
  takkenshi9,
  sanjunanaJou6,
  baikaiKeiyaku7,
  sanjunanaJou7,
  fudousanShutokuzei6,
  koteiShisanzei6,
  joutoShotoku6,
  kikou6,
  keihinSochi4,
  chikaKoji6,
  menkyoYohi6,
  menkyo7,
  menkyoTodokede7,
  gyoushaMeibo8,
  koukokuKisei8,
  hachishuSeigen7,
  hachishuSonota7,
  shoyuukenRyuuho6,
  kashiTanpoRikou6,
  kantokuShobun7,
  jimushoAnnaijo7,
  juugyoushaHyoushiki7,
  shidouKensa6,
  tekiyouJogai6,
  inshizei6,
  tourokuMenkyozei7,
  fudousanShutokuzei7,
  zoyozei6,
  zoyozei7,
  inshizei7,
  kyoutakushoSetsumei6,
  juugyoushaMeibo6,
  coolingOffHyoushiki6,
  kanriKanrishaHoushiki6,
  hanshuuhou6,
  chintaiKoukoku7,
  menkyoJouken6,
  gyoumuGensoku6,
  menkyoShou6,
  kashiTanpoRikou7,
  coolingOff7,
  koukokuKaishi6,
  shoyuukenRyuuho7,
  hachishuSeigen8,
  jutakuLoanKoujo6,
  mokuzou3,
  chikaKoji7,
  tourokuMenkyozei8,
  kikou7,
  jutakuLoanKoujo7,
  juuyouJikou13,
  takkenshi10,
  baikaiKeiyaku8,
  sanjunanaJou8,
  eigyouHoshoukin8,
  hoshouKyoukai8,
  jimushoAnnaijo8,
  kantokuShobun8,
  menkyo8,
  menkyoTodokede8,
  tekiyouJogai7,
  gyomuKinshi7,
  menkyoYohi7,
  gyoushaMeibo9,
  inshizei8,
  fudousanShutokuzei8,
  koteiShisanzei7,
  joutoShotoku7,
  zoyozei8,
  keihinSochi5,
  juuyouJikou14,
  juuyouJikou15,
  menkyo9,
  menkyoTodokede9,
  baikaiKeiyaku9,
  baikaiKeiyaku10,
  sanjunanaJou9,
  takkenshi11,
  kashiTanpoRikou8,
  hoshu5,
  gyoumuGensoku7,
  jimushoAnnaijo9,
  shidouKensa7,
  hoshouKyoukai9,
  inshizei9,
  fudousanShutokuzei9,
  koteiShisanzei8,
  tourokuMenkyozei9,
  chikaKoji8,
  joutoShotoku8,
];

/**
 * アプリが参照する問題。読み込み境界で verified を正規化し、未指定は
 * false(未検証)に倒す(fail-closed)。出題の絞り込みには使わない。配列の順序は保つ。
 */
export const QUESTIONS: Question[] = RAW_QUESTIONS.map(normalizeQuestion);
