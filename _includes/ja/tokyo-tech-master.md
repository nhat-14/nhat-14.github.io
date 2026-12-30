## 探索アルゴリズムの切り替えによる障害物領域での匂い源探索

匂い源探索ロボットは、有害な化学物質が拡散する環境で活動する救助隊にとって重要です。複雑な環境では、確率的な匂い源探索に必要な拡散モデルの構築が困難です。本研究では、環境を異なる解像度の領域に分割し、Infotaxis と Dijkstra のアルゴリズムを切り替えて移動する枠組みを提案しました。これにより探索成功率が向上し、平均移動ステップ数が減少しました。自律移動ロボットへの実装により有効性を検証しました。

**課題**:

* 障害物のある領域でガス源を発見する。
* 障害物領域では従来の Infotaxis などの手法が効果的に働かない。
* ガス濃度が高い領域で探索が停滞する問題を解決する。

### 写真・結果

<center><img src="/assets/images/cpt.jpg" alt="匂い源探索の環境とロボット" width="600" /><p>環境を複数の領域に分割し、ガス検知履歴と環境形状に基づいて探索アルゴリズムを切り替えます。</p></center>

<div style="text-align: center;">
  <video width="600" height="337" controls><source src="/assets/images/master.mp4" type="video/mp4"></video>
  <p>匂い源探索への切り替え計画手法の実装。</p>
</div>

<div style="text-align: center;">
  <video width="600" height="337" controls><source src="/assets/images/master2.mp4" type="video/mp4"></video>
  <p>より複雑な環境での切り替え計画手法。</p>
</div>

### 詳細

**場所**: 東京工業大学 倉林研究室（日本）  
**期間**: 2020年10月～2022年9月  
**概要**: 東京工業大学での修士論文研究。  
**論文**: [Luong et al. (2023)](https://www.mdpi.com/1424-8220/23/3/1140)、[Luong et al. (2024)](https://doi.org/10.1080/18824889.2024.2374569)
