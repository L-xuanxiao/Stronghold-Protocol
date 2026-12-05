// 大厅布局会调整；登录身份从游戏状态核对，不要求昵称或弹窗标题常驻页面。
export function isLobby(state) {
  const classic = state.text.includes('独立模拟') && state.text.includes('同盟模拟');
  const tabbed = state.text.includes('个人模拟') && state.text.includes('联合模拟')
    && (state.simulation === 'coop' && state.text.includes('同盟模拟')
      || state.simulation === 'solo' && state.text.includes('极速模拟') && state.text.includes('独立模拟'));
  return state.route === 'lobby' && state.playerName === 'AndroidQA' && !state.releaseNotes
    && (classic || tabbed);
}
