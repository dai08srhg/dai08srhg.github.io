/**
 * News の期限切れ判定（閲覧時）
 * ビルド時にも 2 ヶ月より古い項目は除いているが、サイトは push したときしか
 * ビルドされないので、その後に期限が切れた項目をここで隠す。
 * すべて隠れたら欄ごと消す。
 */
document.addEventListener('DOMContentLoaded', function () {
  const box = document.querySelector('.news');
  if (!box) return;

  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - 2);
  cutoff.setHours(0, 0, 0, 0);

  let visible = 0;
  box.querySelectorAll('.news__item').forEach(function (item) {
    const [y, m, d] = item.dataset.date.split('-').map(Number);
    if (new Date(y, m - 1, d) <= cutoff) {
      item.remove();
    } else {
      visible++;
    }
  });

  if (visible === 0) box.remove();
});
