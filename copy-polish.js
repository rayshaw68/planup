(() => {
  const polishCalendarLegend = () => {
    const legend = document.getElementById('calendarLegend');
    if (!legend) return;

    const entries = legend.querySelectorAll('span');
    const shortPlan = entries[1];
    if (shortPlan && shortPlan.textContent.trim() === '计划内短期阶段') {
      shortPlan.lastChild.textContent = '关联的短期计划';
    }

    const tip = legend.querySelector('.calendar-edit-tip');
    if (tip && tip.textContent.trim() !== '点击色块即可调整时间') {
      tip.textContent = '点击色块即可调整时间';
    }
  };

  const polishCalendarEditor = () => {
    const editor = document.querySelector('.calendar-inline-editor');
    if (!editor) return;
    const hint = editor.querySelector('.calendar-inline-hint');
    if (!hint) return;
    const missed = Boolean(editor.querySelector('.missed-replan-banner'));
    const text = missed
      ? '拖动下方色条移动排期，拖动两端调整起止；点击上层计划可整体顺延。'
      : '已选中色块：直接拖动可移动排期，拖动两端可调整边界；越过月末后会自动切换月份并保持选中。';
    if (hint.textContent.trim() !== text) hint.textContent = text;
  };

  polishCalendarLegend();
  polishCalendarEditor();

  const legend = document.getElementById('calendarLegend');
  if (legend) {
    new MutationObserver(polishCalendarLegend).observe(legend, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  const editorHost = document.getElementById('calendarEditorHost');
  if (editorHost) {
    new MutationObserver(polishCalendarEditor).observe(editorHost, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }
})();
