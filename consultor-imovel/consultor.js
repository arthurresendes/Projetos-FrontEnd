(function () {
  "use strict";

  var TEL = "PREENCHER_NUMERO_COM_DDI";
  var FORM_ENDPOINT = "https://formspree.io/f/PREENCHER_ID_FORMSPREE";
  var FAV_KEY = "consultor:favoritos";
  var TIPOS = { apartamento: "Apartamento", casa: "Casa", terreno: "Terreno" };
  var IMOVEIS = window.IMOVEIS || [];

  function brl(n) {
    return "R$ " + n.toLocaleString("pt-BR");
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
  function norm(s) {
    return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }
  function foto(url, w) {
    return url + "?auto=format&fit=crop&w=" + w + "&q=75";
  }
  function ref(i) {
    return String(i.id).padStart(3, "0");
  }
  function waLink(msg) {
    return "https://wa.me/" + TEL + "?text=" + encodeURIComponent(msg);
  }
  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  var favState = (function () {
    try {
      var v = JSON.parse(localStorage.getItem(FAV_KEY));
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  })();

  function favSave() {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(favState));
    } catch (e) {}
  }
  function isFav(id) {
    return favState.indexOf(id) !== -1;
  }
  function toggleFav(id) {
    favState = isFav(id)
      ? favState.filter(function (x) {
          return x !== id;
        })
      : favState.concat(id);
    favSave();
    syncFavUI();
    document.dispatchEvent(new CustomEvent("favschange"));
  }
  function syncFavUI() {
    $$("[data-fav]").forEach(function (btn) {
      var on = isFav(Number(btn.getAttribute("data-fav")));
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      var icon = $(".bi", btn);
      if (icon) icon.className = "bi " + (on ? "bi-heart-fill" : "bi-heart");
      var label = $(".fav-label", btn);
      if (label) label.textContent = on ? "Remover dos favoritos" : "Favoritar";
    });
    $$(".fav-count").forEach(function (el) {
      el.textContent = favState.length;
    });
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-fav]");
    if (btn) toggleFav(Number(btn.getAttribute("data-fav")));
  });

  function cardHTML(i) {
    var url = "imovel.html?id=" + i.id;
    var on = isFav(i.id);
    var meta = "";
    if (i.dormitorios)
      meta +=
        '<li><i class="bi bi-door-open" aria-hidden="true"></i>' +
        i.dormitorios +
        (i.dormitorios === 1 ? " dormitório" : " dormitórios") +
        "</li>";
    if (i.metros)
      meta +=
        '<li><i class="bi bi-arrows-fullscreen" aria-hidden="true"></i>' +
        i.metros +
        " m²</li>";
    return (
      '<article class="card">' +
      '<div class="card__media">' +
      '<a href="' +
      url +
      '" tabindex="-1"><img src="' +
      foto(i.imagem, 640) +
      '" alt="' +
      esc(i.nome) +
      '" width="640" height="480" loading="lazy"></a>' +
      (i.exemplo ? '<span class="tag">Exemplo ilustrativo</span>' : "") +
      '<button type="button" class="fav" data-fav="' +
      i.id +
      '" aria-pressed="' +
      on +
      '" aria-label="Favoritar ' +
      esc(i.nome) +
      '"><i class="bi ' +
      (on ? "bi-heart-fill" : "bi-heart") +
      '" aria-hidden="true"></i></button>' +
      "</div>" +
      '<div class="card__body">' +
      '<p class="card__kicker">' +
      esc(TIPOS[i.tipo] || i.tipo) +
      " · " +
      esc(i.bairro) +
      "</p>" +
      '<h3 class="card__title"><a href="' +
      url +
      '">' +
      esc(i.nome) +
      "</a></h3>" +
      '<p class="card__price">' +
      brl(i.preco) +
      "</p>" +
      (meta ? '<ul class="meta">' + meta + "</ul>" : "") +
      '<a class="btn btn--ghost" href="' +
      url +
      '">Ver detalhes</a>' +
      "</div></article>"
    );
  }

  function initMenu() {
    var toggle = $("#menu-toggle"),
      nav = $("#nav");
    if (!toggle || !nav) return;
    function set(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      $(".bi", toggle).className = "bi " + (open ? "bi-x-lg" : "bi-list");
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    }
    toggle.addEventListener("click", function () {
      set(!nav.classList.contains("is-open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) set(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") set(false);
    });
  }

  function initHome() {
    var results = $("#resultados");
    if (!results) return;

    var destaques = $("#destaques");
    if (destaques) {
      var lista = IMOVEIS.filter(function (i) {
        return i.destaque;
      });
      destaques.innerHTML = lista.map(cardHTML).join("");
    }

    var f = {
      q: $("#f-busca"),
      tipo: $("#f-tipo"),
      bairro: $("#f-bairro"),
      min: $("#f-min"),
      max: $("#f-max"),
      dorm: $("#f-dorm"),
      ordem: $("#f-ordem"),
      favs: $("#f-favs"),
    };
    var count = $("#contagem"),
      hint = $("#f-hint");

    var bairros = IMOVEIS.map(function (i) {
      return i.bairro;
    })
      .filter(function (b, idx, arr) {
        return b && arr.indexOf(b) === idx;
      })
      .sort(function (a, b) {
        return a.localeCompare(b, "pt-BR");
      });
    f.bairro.insertAdjacentHTML(
      "beforeend",
      bairros
        .map(function (b) {
          return '<option value="' + esc(b) + '">' + esc(b) + "</option>";
        })
        .join(""),
    );

    function render() {
      var q = norm(f.q.value.trim());
      var min = f.min.value === "" ? null : Number(f.min.value);
      var max = f.max.value === "" ? null : Number(f.max.value);
      var invalid = min !== null && max !== null && min > max;
      hint.textContent = invalid ? "O valor mínimo é maior que o máximo." : "";

      var out = invalid
        ? []
        : IMOVEIS.filter(function (i) {
            if (
              q &&
              norm(
                [
                  i.nome,
                  i.descricao,
                  i.bairro,
                  i.cidade,
                  "ref " + ref(i),
                  TIPOS[i.tipo],
                ].join(" "),
              ).indexOf(q) === -1
            )
              return false;
            if (f.tipo.value && i.tipo !== f.tipo.value) return false;
            if (f.bairro.value && i.bairro !== f.bairro.value) return false;
            if (min !== null && i.preco < min) return false;
            if (max !== null && i.preco > max) return false;
            if (f.dorm.value) {
              if (i.dormitorios == null) return false;
              if (
                f.dorm.value === "4+"
                  ? i.dormitorios < 4
                  : i.dormitorios !== Number(f.dorm.value)
              )
                return false;
            }
            if (f.favs.checked && !isFav(i.id)) return false;
            return true;
          });

      var o = f.ordem.value;
      if (o === "preco_asc")
        out.sort(function (a, b) {
          return a.preco - b.preco;
        });
      else if (o === "preco_desc")
        out.sort(function (a, b) {
          return b.preco - a.preco;
        });
      else if (o === "metros")
        out.sort(function (a, b) {
          return (b.metros || -1) - (a.metros || -1);
        });

      count.textContent =
        out.length === 1
          ? "1 imóvel encontrado"
          : out.length + " imóveis encontrados";
      results.innerHTML = out.length
        ? out.map(cardHTML).join("")
        : '<div class="empty"><h3>' +
          (f.favs.checked && !favState.length
            ? "Você ainda não favoritou nenhum imóvel"
            : "Nenhum imóvel encontrado") +
          "</h3>" +
          "<p>" +
          (f.favs.checked && !favState.length
            ? "Toque no coração de um imóvel para guardá-lo aqui."
            : "Tente ajustar ou limpar os filtros.") +
          "</p>" +
          '<button type="button" class="btn btn--ghost" data-clear>Limpar filtros</button></div>';
    }

    function clear() {
      f.q.value = "";
      f.tipo.value = "";
      f.bairro.value = "";
      f.min.value = "";
      f.max.value = "";
      f.dorm.value = "";
      f.ordem.value = "";
      f.favs.checked = false;
      render();
    }

    Object.keys(f).forEach(function (k) {
      f[k].addEventListener(
        f[k].tagName === "SELECT" || f[k].type === "checkbox"
          ? "change"
          : "input",
        render,
      );
    });
    $("#f-limpar").addEventListener("click", clear);
    $("#f-form").addEventListener("submit", function (e) {
      e.preventDefault();
      render();
    });
    results.addEventListener("click", function (e) {
      if (e.target.closest("[data-clear]")) clear();
    });
    document.addEventListener("favschange", function () {
      if (f.favs.checked) render();
    });

    var box = $("#filtros");
    if (box && window.matchMedia("(max-width: 860px)").matches)
      box.removeAttribute("open");

    $$("[data-open-favs]").forEach(function (a) {
      a.addEventListener("click", function () {
        f.favs.checked = true;
        if (box) box.setAttribute("open", "");
        render();
      });
    });

    render();
  }

  function initDetail() {
    var root = $("#detalhe");
    if (!root) return;
    var id = Number(new URLSearchParams(location.search).get("id"));
    var i = IMOVEIS.filter(function (x) {
      return x.id === id;
    })[0];

    if (!i) {
      document.title = "Imóvel não encontrado | [PREENCHER NOME]";
      root.innerHTML =
        '<div class="empty"><h1>Imóvel não encontrado</h1><p>O link pode estar incorreto ou o imóvel não está mais disponível.</p><a class="btn btn--primary" href="index.html#imoveis">Ver todos os imóveis</a></div>';
      return;
    }

    document.title = i.nome + " em " + i.bairro + " | [PREENCHER NOME]";
    var desc = $('meta[name="description"]');
    if (desc)
      desc.setAttribute(
        "content",
        i.nome + " em " + i.bairro + ", " + i.cidade + ". " + i.descricao,
      );
    var ogt = $('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", document.title);
    var ogi = $('meta[property="og:image"]');
    if (ogi) ogi.setAttribute("content", foto(i.imagem, 1200));

    var imagens = i.imagens && i.imagens.length ? i.imagens : [i.imagem];
    var feats = "<li><b>Tipo</b>" + esc(TIPOS[i.tipo] || i.tipo) + "</li>";
    if (i.dormitorios != null && i.tipo !== "terreno")
      feats += "<li><b>Dormitórios</b>" + i.dormitorios + "</li>";
    if (i.metros) feats += "<li><b>Área</b>" + i.metros + " m²</li>";
    feats +=
      "<li><b>Localização</b>" + esc(i.bairro) + ", " + esc(i.cidade) + "</li>";
    feats += "<li><b>Referência</b>" + ref(i) + "</li>";

    var msg =
      'Olá, tenho interesse no imóvel "' +
      i.nome +
      '" (Ref. ' +
      ref(i) +
      ", " +
      i.bairro +
      ", " +
      brl(i.preco) +
      "). " +
      location.href;

    root.innerHTML =
      '<div class="gallery" aria-roledescription="galeria de imagens">' +
      '<div class="gallery__main"><img id="g-img" src="' +
      foto(imagens[0], 1200) +
      '" alt="' +
      esc(i.nome) +
      '" width="1200" height="750">' +
      (imagens.length > 1
        ? '<button type="button" class="gallery__btn gallery__btn--prev" id="g-prev" aria-label="Imagem anterior"><i class="bi bi-chevron-left" aria-hidden="true"></i></button>' +
          '<button type="button" class="gallery__btn gallery__btn--next" id="g-next" aria-label="Próxima imagem"><i class="bi bi-chevron-right" aria-hidden="true"></i></button>' +
          '<span class="gallery__count" id="g-count" aria-live="polite"></span>'
        : "") +
      "</div>" +
      (imagens.length > 1
        ? '<div class="gallery__thumbs" id="g-thumbs">' +
          imagens
            .map(function (src, n) {
              return (
                '<button type="button" data-n="' +
                n +
                '" aria-label="Ver imagem ' +
                (n + 1) +
                '"><img src="' +
                foto(src, 200) +
                '" alt=""></button>'
              );
            })
            .join("") +
          "</div>"
        : "") +
      '<h2 style="margin-top:2rem">Sobre o imóvel</h2><p>' +
      esc(i.descricao) +
      "</p>" +
      '<ul class="detail__features">' +
      feats +
      "</ul>" +
      (i.exemplo
        ? '<p class="notice">Imóvel de exemplo ilustrativo: dados e imagens são apenas demonstrativos e não representam uma oferta real.</p>'
        : "") +
      "</div>" +
      '<aside class="detail__panel" aria-label="Resumo e contato">' +
      '<p class="card__kicker">' +
      esc(TIPOS[i.tipo] || i.tipo) +
      " · Ref. " +
      ref(i) +
      "</p>" +
      '<h1 style="font-size:1.7rem">' +
      esc(i.nome) +
      "</h1>" +
      '<p class="lead" style="font-size:1rem;margin:0"><i class="bi bi-geo-alt" aria-hidden="true"></i> ' +
      esc(i.bairro) +
      ", " +
      esc(i.cidade) +
      "</p>" +
      '<p class="detail__price">' +
      brl(i.preco) +
      "</p>" +
      '<div class="detail__actions">' +
      '<a class="btn btn--wa btn--block" href="' +
      waLink(msg) +
      '" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Falar com o corretor</a>' +
      '<button type="button" class="btn btn--ghost btn--block" data-fav="' +
      i.id +
      '" aria-pressed="' +
      isFav(i.id) +
      '"><i class="bi bi-heart" aria-hidden="true"></i> <span class="fav-label">Favoritar</span></button>' +
      '<a class="btn btn--ghost btn--block" href="index.html#imoveis">Voltar ao catálogo</a>' +
      "</div></aside>";

    if (imagens.length > 1) {
      var cur = 0,
        img = $("#g-img"),
        cnt = $("#g-count");
      var show = function (n) {
        cur = (n + imagens.length) % imagens.length;
        img.src = foto(imagens[cur], 1200);
        cnt.textContent = cur + 1 + " / " + imagens.length;
        $$("#g-thumbs button").forEach(function (b, k) {
          if (k === cur) b.setAttribute("aria-current", "true");
          else b.removeAttribute("aria-current");
        });
      };
      $("#g-prev").addEventListener("click", function () {
        show(cur - 1);
      });
      $("#g-next").addEventListener("click", function () {
        show(cur + 1);
      });
      $("#g-thumbs").addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (b) show(Number(b.getAttribute("data-n")));
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") show(cur - 1);
        if (e.key === "ArrowRight") show(cur + 1);
      });
      show(0);
    }
    syncFavUI();
  }

  function initForm() {
    var form = $("#form-anuncio");
    if (!form) return;
    var status = $("#form-status"),
      btn = $('button[type="submit"]', form);

    function say(kind, html) {
      status.className = "form-status is-" + kind;
      status.innerHTML = html;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      btn.disabled = true;
      say("info", "Enviando…");
      fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          form.reset();
          say(
            "ok",
            "Recebemos seus dados! Entraremos em contato em breve.",
          );
        })
        .catch(function () {
          var d = new FormData(form);
          var m =
            "Olá, quero anunciar meu imóvel. Nome: " +
            d.get("nome") +
            ". Tipo: " +
            d.get("tipo") +
            ". Finalidade: " +
            d.get("finalidade") +
            ". Local: " +
            d.get("bairro") +
            ", " +
            d.get("cidade") +
            ".";
          say(
            "error",
            "Não foi possível enviar o e-mail. Esse é um site base.",
          );
        })
        .then(function () {
          btn.disabled = false;
        });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMenu();
    initHome();
    initDetail();
    initForm();
    syncFavUI();
    $$(".year").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  });
})();
