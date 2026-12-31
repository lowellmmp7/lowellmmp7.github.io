
(function(){
  "use strict";
  var d = document;

  /* 移动端导航折叠 */
  var toggle = d.querySelector('.nav-toggle');
  var nav = d.getElementById('site-nav');
  if(toggle && nav){
    toggle.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? '✕ 关闭' : '☰ 菜单';
    });
    nav.addEventListener('click', function(e){
      if(e.target.tagName === 'A'){
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded','false');
        toggle.textContent = '☰ 菜单';
      }
    });
  }

  /* Toast */
  var toast = d.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    if(!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2200);
  }

  /* 点赞 */
  var likeBtn = d.getElementById('like-btn');
  var likeCount = d.getElementById('like-count');
  if(likeBtn && likeCount){
    likeBtn.addEventListener('click', function(){
      var on = likeBtn.getAttribute('aria-pressed') === 'true';
      var num = parseInt(likeCount.textContent, 10) || 0;
      likeCount.textContent = on ? num - 1 : num + 1;
      likeBtn.setAttribute('aria-pressed', on ? 'false' : 'true');
      likeBtn.classList.toggle('active', !on);
      showToast(on ? '已取消喜欢' : '感谢你的喜欢，已记录');
    });
  }

  /* 第二处点赞（有用） */
  var likeBtn2 = d.getElementById('like-btn-2');
  if(likeBtn2){
    likeBtn2.addEventListener('click', function(){
      var on = likeBtn2.getAttribute('aria-pressed') === 'true';
      likeBtn2.setAttribute('aria-pressed', on ? 'false' : 'true');
      likeBtn2.classList.toggle('active', !on);
      likeBtn2.textContent = on ? '♥ 有用' : '✓ 已标记有用';
      showToast(on ? '已取消标记' : '已标记为有用，谢谢反馈');
    });
  }

  /* 收藏 */
  var favBtn = d.getElementById('fav-btn');
  if(favBtn){
    favBtn.addEventListener('click', function(){
      var on = favBtn.getAttribute('aria-pressed') === 'true';
      favBtn.setAttribute('aria-pressed', on ? 'false' : 'true');
      favBtn.classList.toggle('active', !on);
      favBtn.textContent = on ? '☆ 收藏栏目' : '★ 已收藏';
      showToast(on ? '已取消收藏该栏目' : '已收藏该栏目，下次更易找回');
    });
  }

  /* 复制链接 */
  var copyBtn = d.getElementById('copy-btn');
  if(copyBtn){
    copyBtn.addEventListener('click', function(){
      var url = window.location.href;
      function done(){ showToast('页面链接已复制，可分享给同事'); }
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(url).then(done).catch(fallback);
      }else{
        fallback();
      }
      function fallback(){
        var ta = d.createElement('textarea');
        ta.value = url;
        ta.setAttribute('readonly','');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        d.body.appendChild(ta);
        ta.select();
        try{ d.execCommand('copy'); }catch(err){}
        d.body.removeChild(ta);
        done();
      }
    });
  }

  /* 分享 */
  var shareBtn = d.getElementById('share-btn');
  if(shareBtn){
    shareBtn.addEventListener('click', function(){
      var url = window.location.href;
      if(navigator.share){
        navigator.share({title: d.title, url: url}).catch(function(){});
      }else{
        showToast('可复制当前页面链接，再发送给同事');
      }
    });
  }

  /* 配色筛选 */
  var grid = d.getElementById('palette-grid');
  var cards = grid ? Array.prototype.slice.call(grid.querySelectorAll('.card')) : [];
  var searchInput = d.getElementById('search-input');
  var chips = Array.prototype.slice.call(d.querySelectorAll('.filter-chip'));
  var emptyTip = d.getElementById('empty-tip');
  var hint = d.getElementById('filter-hint');
  var current = 'all';

  function applyFilter(){
    var kw = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var shown = 0;
    cards.forEach(function(card){
      var cat = card.getAttribute('data-cat') || '';
      var key = (card.getAttribute('data-key') || '').toLowerCase();
      var text = (card.textContent || '').toLowerCase();
      var catOk = (current === 'all') || (cat === current);
      var kwOk = !kw || key.indexOf(kw) > -1 || text.indexOf(kw) > -1;
      var ok = catOk && kwOk;
      card.style.display = ok ? '' : 'none';
      if(ok) shown++;
    });
    if(emptyTip) emptyTip.classList.toggle('show', shown === 0);
    if(hint){
      var label = current === 'all' ? '全部' : (current === 'flower' ? '花色系' : current === 'leaf' ? '叶色系' : '中性系');
      hint.textContent = '当前筛选：' + label + (kw ? '，关键词“' + kw + '”' : '') + '，共显示 ' + shown + ' 组配色。';
    }
  }

  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      current = chip.getAttribute('data-filter') || 'all';
      chips.forEach(function(c){ c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      applyFilter();
    });
  });

  if(searchInput){
    searchInput.addEventListener('input', applyFilter);
    searchInput.addEventListener('keydown', function(e){
      if(e.key === 'Enter'){ e.preventDefault(); applyFilter(); }
    });
  }

  /* FAQ 展开折叠 */
  var faqItems = Array.prototype.slice.call(d.querySelectorAll('.faq-item'));
  faqItems.forEach(function(item){
    var q = item.querySelector('.faq-q');
    if(!q) return;
    q.addEventListener('click', function(){
      var open = item.classList.toggle('open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* 回到顶部 */
  var topBtn = d.getElementById('to-top');
  if(topBtn){
    window.addEventListener('scroll', function(){
      topBtn.classList.toggle('show', window.pageYOffset > 420);
    }, {passive:true});
    topBtn.addEventListener('click', function(){
      window.scrollTo({top:0, behavior:'smooth'});
    });
  }

  /* 色块点击复制色值 */
  Array.prototype.slice.call(d.querySelectorAll('.swatch')).forEach(function(sw){
    sw.style.cursor = 'pointer';
    sw.setAttribute('role','button');
    sw.setAttribute('tabindex','0');
    sw.setAttribute('title','点击复制色值');
    function pick(){
      var val = sw.style.backgroundColor || '';
      var m = val.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
      var hex = '—';
      if(m){
        hex = '#' + [1,2,3].map(function(i){
          var h = parseInt(m[i],10).toString(16).toUpperCase();
          return h.length === 1 ? '0' + h : h;
        }).join('');
      }
      showToast('已复制色值 ' + hex);
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(hex).catch(function(){});
      }
    }
    sw.addEventListener('click', pick);
    sw.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pick(); }
    });
  });
})();
