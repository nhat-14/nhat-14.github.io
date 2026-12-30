# AOTULE プログラム

アジア・オセアニア工学系大学連合（Asia-Oceania Top University League on Engineering、AOTULE）、2019年。

## 障害物の多い屋内環境におけるガス分布の確率的マッピング

SLAM と化学センシングを組み合わせ、屋内でのガス追跡を改善する化学プルーム追跡（CPT）ロボットを研究しました。全方向移動ロボットで取得した化学センサーのデータを Kernel DM + V 法でオフライン処理し、ガス分布マップを作成しました。

**課題**:

* ガス分布は乱流の影響を受ける。
* ガスセンサーの応答時間と回復時間が長い。
* ガス源が必ずしもガス濃度の最も高い場所にあるとは限らない。
* 1回の測定で得られる情報は非常に狭い領域に限られる。
* ロボットが異なる場所で取得した測定値からガス源の位置を推定する。

### 写真・結果

<center><img src="/assets/images/aotule.png" alt="ガス濃度マップ" width="600" /><p>Kernel DM+V によるセンサーデータの後処理で得られた (a) 平均ガス濃度マップと (b) ガス濃度の分散マップ。</p></center>
<center><img src="/assets/images/aotule_exp.gif" alt="ガス濃度の測定実験" width="600" /><p>SLAM を行いながらガス濃度を測定する実験。</p></center>
<center><img src="/assets/images/kuralab19.jpg" alt="倉林研究室のメンバー" width="600" /><p>倉林研究室の皆さんと。</p></center>
<center><img src="/assets/images/minna.png" alt="AOTULE の参加者" width="600" /><p>AOTULE プログラムの学生たちと。</p></center>

### 詳細

**場所**: 東京工業大学 倉林研究室（日本）  
**期間**: 2019年6月1日～8月31日  
**概要**: ハノイ工科大学から交換留学生に選ばれ、東京工業大学で開催された AOTULE プログラムに参加しました。  
**参考**: [Kamarudin et al. (2018)](https://doi.org/10.1080/01691864.2018.1516568)  
**ソースコード**: [GitHub リポジトリ](https://github.com/nhat-14/Kernel_DM_V)
