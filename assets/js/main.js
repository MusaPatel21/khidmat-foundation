! function(t) {
  "use strict";

  function e(e) {
    t(e).length > 0 && t(e).each((function() {
      var e = t(this).find("a");
      t(this).find(e).each((function() {
        t(this).on("click", (function() {
          var e = t(this.getAttribute("href"));
          e.length && (event.preventDefault(), t("html, body").stop().animate({
            scrollTop: e.offset().top - 10
          }, 1e3))
        }))
      }))
    }))
  }
  if (window.addEventListener("load", (function() {
      t(".preloader").fadeOut(), new WOW({
        boxClass: "wow",
        animateClass: "animated",
        offset: 0,
        mobile: !1,
        live: !0
      }).init()
    })), t(document).on("click", ".preloaderCls", (function(e) {
      e.preventDefault(), t(".preloader").hide()
    })), t.fn.thmobilemenu = function(e) {
      var o = t.extend({
        menuToggleBtn: ".th-menu-toggle",
        bodyToggleClass: "th-body-visible",
        subMenuClass: "th-submenu",
        subMenuParent: "menu-item-has-children",
        thSubMenuParent: "th-item-has-children",
        subMenuParentToggle: "th-active",
        meanExpandClass: "th-mean-expand",
        appendElement: '<span class="th-mean-expand"></span>',
        subMenuToggleClass: "th-open",
        toggleSpeed: 400
      }, e);
      return this.each((function() {
        var e = t(this);

        function n() {
          e.toggleClass(o.bodyToggleClass);
          var n = "." + o.subMenuClass;
          t(n).each((function() {
            t(this).hasClass(o.subMenuToggleClass) && (t(this).removeClass(o.subMenuToggleClass), t(this).css("display", "none"), t(this).parent().removeClass(o.subMenuParentToggle))
          }))
        }
        e.find("." + o.subMenuParent).each((function() {
          var e = t(this).find("ul");
          e.addClass(o.subMenuClass), e.css("display", "none"), t(this).addClass(o.subMenuParent), t(this).addClass(o.thSubMenuParent), t(this).children("a").append(o.appendElement)
        }));
        var a = "." + o.thSubMenuParent + " > a";
        t(a).each((function() {
          t(this).on("click", (function(e) {
            var n, a;
            e.preventDefault(), n = t(this).parent(), (a = n.children("ul")).length > 0 && (n.toggleClass(o.subMenuParentToggle), a.slideToggle(o.toggleSpeed), a.toggleClass(o.subMenuToggleClass))
          }))
        })), t(o.menuToggleBtn).each((function() {
          t(this).on("click", (function() {
            n()
          }))
        })), e.on("click", (function(t) {
          t.stopPropagation(), n()
        })), e.find("div").on("click", (function(t) {
          t.stopPropagation()
        }))
      }))
    }, t(".th-menu-wrapper").thmobilemenu(), t(window).scroll((function() {
      t(this).scrollTop() > 100 ? (t(".sticky-wrapper").addClass("sticky"), t(".category-menu").addClass("close-category")) : (t(".sticky-wrapper").removeClass("sticky"), t(".category-menu").removeClass("close-category"))
    })), t(".menu-expand").each((function() {
      t(this).on("click", (function(e) {
        e.preventDefault(), t(".category-menu").toggleClass("open-category")
      }))
    })), e(".onepage-nav"), e(".scroll-down"), function() {
      var initialized = false;

      function initScrollTop() {
        var button = document.querySelector(".scroll-top");
        var path = document.querySelector(".scroll-top path");
        if (!button || !path || initialized) return;

        initialized = true;
        var length = path.getTotalLength();
        path.style.transition = path.style.WebkitTransition = "none";
        path.style.strokeDasharray = length + " " + length;
        path.style.strokeDashoffset = length;
        path.getBoundingClientRect();
        path.style.transition = path.style.WebkitTransition = "stroke-dashoffset 10ms linear";

        function update() {
          var scrollTop = t(window).scrollTop();
          var scrollRange = t(document).height() - t(window).height();
          var offset = scrollRange > 0 ? length - scrollTop * length / scrollRange : length;
          path.style.strokeDashoffset = offset;
          t(button).toggleClass("show", scrollTop > 50);
        }

        t(window).on("scroll", update);
        t(document).on("click", ".scroll-top", function(event) {
          event.preventDefault();
          t("html, body").stop().animate({scrollTop: 0}, 750);
        });
        update();
      }

      initScrollTop();
      new MutationObserver(initScrollTop).observe(document.documentElement, {
        childList: true,
        subtree: true
      });
    }()) {
  }
  t("[data-bg-src]").length > 0 && t("[data-bg-src]").each((function() {
    var e = t(this).attr("data-bg-src");
    t(this).css("background-image", "url(" + e + ")"), t(this).removeAttr("data-bg-src").addClass("background-image")
  })), t("[data-bg-color]").length > 0 && t("[data-bg-color]").each((function() {
    var e = t(this).attr("data-bg-color");
    t(this).css("background-color", e), t(this).removeAttr("data-bg-color")
  })), t("[data-theme-color]").length > 0 && t("[data-theme-color]").each((function() {
    var e = t(this).attr("data-theme-color");
    t(this).get(0).style.setProperty("--theme-color", e), t(this).removeAttr("data-theme-color")
  })), t("[data-border]").each((function() {
    var e = t(this).data("border");
    t(this).css("--th-border-color", e)
  })), t("[data-mask-src]").length > 0 && t("[data-mask-src]").each((function() {
    var e = t(this).attr("data-mask-src");
    t(this).css({
      "mask-image": "url(" + e + ")",
      "-webkit-mask-image": "url(" + e + ")"
    }), t(this).addClass("bg-mask"), t(this).removeAttr("data-mask-src")
  })), t(".th-slider").each((function() {
    var e = t(this),
      o = t(this).data("slider-options") || {},
      n = e.find(".slider-prev"),
      a = e.find(".slider-next"),
      s = e.find(".slider-pagination").get(0),
      i = e.find(".slider-pagination2"),
      r = e.find(".slider-pagination-progressbar2 .slider-progressbar-fill"),
      c = {
        slidesPerView: 1,
        spaceBetween: o.spaceBetween || 24,
        loop: !1 !== o.loop,
        speed: o.speed || 1e3,
        autoplay: o.autoplay || {
          delay: 6e3,
          disableOnInteraction: !1
        },
        navigation: {
          prevEl: n.get(0),
          nextEl: a.get(0)
        },
        pagination: {
          el: s,
          type: o.paginationType || "bullets",
          clickable: !0,
          renderBullet: function(t, e) {
            var o = t + 1;
            return '<span class="' + e + '" aria-label="Go to Slide ' + (o < 10 ? "0" + o : o) + '"></span>'
          }
        },
        on: {
          init: function() {
            d(this), u(this)
          },
          slideChange: function() {
            d(this), u(this)
          }
        }
      },
      l = t.extend({}, c, o);
    new Swiper(e.get(0), l);

    function d(t) {
      var e = t.realIndex + 1,
        o = t.slides.length;
      i.html('<span class="current-slide">' + (e < 10 ? "0" + e : e) + '</span> <span class="divider"></span> <span class="total-slides">' + (o < 10 ? "0" + o : o) + "</span>")
    }

    function u(t) {
      var e = (t.realIndex + 1) / t.slides.length * 100;
      r.css("height", e + "%")
    }
    t(".slider-area").length > 0 && t(".slider-area").closest(".container").parent().addClass("arrow-wrap")
  })), t("[data-ani]").each((function() {
    var e = t(this).data("ani");
    t(this).addClass(e)
  })), t("[data-ani-delay]").each((function() {
    var e = t(this).data("ani-delay");
    t(this).css("animation-delay", e)
  })), t("[data-slider-prev], [data-slider-next]").on("click", (function() {
    var e = t(this).data("slider-prev") || t(this).data("slider-next"),
      o = t(e);
    if (o.length) {
      var n = o[0].swiper;
      n && (t(this).data("slider-prev") ? n.slidePrev() : (navigator, n.slideNext()))
    }
  })), t(window).on("load", (function() {
    t(".hero-thumb-tab").length && t(".hero-slider4").length && function(e, o) {
      var n = t(e).find(".tab-btn"),
        a = t('<span class="indicator"></span>').appendTo(e),
        s = t(o).map((function() {
          return this.swiper
        })).get();
      n.on("click", (function(o) {
        o.preventDefault();
        var n = t(this),
          a = n.index();
        n.addClass("active").siblings().removeClass("active"), c(n, t(e)), s.forEach((function(t) {
          t && t.slideToLoop(a)
        }))
      })), s.forEach((function(o) {
        o && o.on("slideChange", (function() {
          var a = o.realIndex,
            s = n.eq(a);
          s.addClass("active").siblings().removeClass("active"), c(s, t(e))
        }))
      }));
      var i = s[0]?.realIndex || 0,
        r = n.eq(i);

      function c(t, e) {
        var o = t.position(),
          n = parseInt(t.css("margin-top"), 10) || 0,
          s = parseInt(t.css("margin-left"), 10) || 0;
        a.css("--height-set", t.outerHeight() + "px"), a.css("--width-set", t.outerWidth() + "px"), a.css("--pos-y", o.top + n + "px"), a.css("--pos-x", o.left + s + "px")
      }
      r.addClass("active").siblings().removeClass("active"), c(r, t(e))
    }(".hero-thumb-tab", ".hero-slider4")
  }));
  var i, r, c, l = ".ajax-contact",
    d = "is-invalid",
    u = '[name="email"]',
    h = '[name="name"],[name="email"],[name="subject"],[name="number"],[name="message"]',
    p = t(".form-messages");

  function f() {
    var e, o = t(l).serialize();
    e = function() {
      var e, o = !0;

      function n(n) {
        n = n.split(",");
        for (var a = 0; a < n.length; a++) e = l + " " + n[a], t(e).val() ? (t(e).removeClass(d), o = !0) : (t(e).addClass(d), o = !1)
      }
      n(h), t(u).val() && t(u).val().match(/^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/) ? (t(u).removeClass(d), o = !0) : (t(u).addClass(d), o = !1);
      return o
    }(), e && jQuery.ajax({
      url: t(l).attr("action"),
      data: o,
      type: "POST"
    }).done((function(e) {
      p.removeClass("error"), p.addClass("success"), p.text(e), t(l + ' input:not([type="submit"]),' + l + " textarea").val("")
    })).fail((function(t) {
      p.removeClass("success"), p.addClass("error"), "" !== t.responseText ? p.html(t.responseText) : p.html("Oops! An error occured and your message could not be sent.")
    }))
  }

  function m(e, o, n, a) {
    t(o).on("click", (function(o) {
      o.preventDefault(), t(e).addClass(a)
    })), t(e).on("click", (function(o) {
      o.stopPropagation(), t(e).removeClass(a)
    })), t(e + " > div").on("click", (function(o) {
      o.stopPropagation(), t(e).addClass(a)
    })), t(n).on("click", (function(o) {
      o.preventDefault(), o.stopPropagation(), t(e).removeClass(a)
    }))
  }

  function g(t) {
    return parseInt(t, 10)
  }
  t(l).on("submit", (function(t) {
    t.preventDefault(), f()
  })), i = ".popup-search-box", r = ".searchClose", c = "show", t(".searchBoxToggler").on("click", (function(e) {
    e.preventDefault(), t(i).addClass(c)
  })), t(i).on("click", (function(e) {
    e.stopPropagation(), t(i).removeClass(c)
  })), t(i).find("form").on("click", (function(e) {
    e.stopPropagation(), t(i).addClass(c)
  })), t(r).on("click", (function(e) {
    e.preventDefault(), e.stopPropagation(), t(i).removeClass(c)
  })), m(".sidemenu-cart", ".sideMenuToggler", ".sideMenuCls", "show"), m(".sidemenu-info", ".sideMenuInfo", ".sideMenuCls", "show"), t(".popup-image").magnificPopup({
    type: "image",
    mainClass: "mfp-zoom-in",
    removalDelay: 260,
    gallery: {
      enabled: !0
    }
  }), t(".popup-video").magnificPopup({
    type: "iframe",
    mainClass: "mfp-zoom-in"
  }), t(".popup-content").magnificPopup({
    type: "inline",
    midClick: !0
  }), t.fn.sectionPosition = function(e, o) {
    t(this).each((function() {
      var n, a, s, i, r, c = t(this);
      n = Math.floor(c.height() / 2), a = c.attr(e), s = c.attr(o), i = g(t(s).css("padding-top")), r = g(t(s).css("padding-bottom")), "top-half" === a ? (t(s).css("padding-bottom", r + n + "px"), c.css("margin-top", "-" + n + "px")) : "bottom-half" === a && (t(s).css("padding-top", i + n + "px"), c.css("margin-bottom", "-" + n + "px"))
    }))
  };
  var v = "[data-sec-pos]";
  t(v).length && t(v).imagesLoaded((function() {
    t(v).sectionPosition("data-sec-pos", "data-pos-for")
  })), t(".filter-active").imagesLoaded((function() {
    var e = ".filter-active",
      o = ".filter-menu-active";
    if (t(e).length > 0) {
      var n = t(e).isotope({
        itemSelector: ".filter-item",
        filter: "*",
        masonry: {
          columnWidth: 1
        }
      });
      t(o).on("click", "button", (function() {
        var e = t(this).attr("data-filter");
        n.isotope({
          filter: e
        })
      })), t(o).on("click", "button", (function(e) {
        e.preventDefault(), t(this).addClass("active"), t(this).siblings(".active").removeClass("active")
      }))
    }
  })), t(".masonary-active, .woocommerce-Reviews .comment-list").imagesLoaded((function() {
    var e = ".masonary-active, .woocommerce-Reviews .comment-list";
    t(e).length > 0 && t(e).isotope({
      itemSelector: ".filter-item, .woocommerce-Reviews .comment-list li",
      filter: "*",
      masonry: {
        columnWidth: 1
      }
    }), t('[data-bs-toggle="tab"]').on("shown.bs.tab", (function(o) {
      t(e).isotope({
        filter: "*"
      })
    }))
  })), t(".counter-number").counterUp({
    delay: 10,
    time: 1e3
  }), t.fn.shapeMockup = function() {
    t(this).each((function() {
      var e = t(this),
        o = e.data("top"),
        n = e.data("right"),
        a = e.data("bottom"),
        s = e.data("left");
      e.css({
        top: o,
        right: n,
        bottom: a,
        left: s
      }).removeAttr("data-top").removeAttr("data-right").removeAttr("data-bottom").removeAttr("data-left").parent().addClass("shape-mockup-wrap")
    }))
  }, t(".shape-mockup") && t(".shape-mockup").shapeMockup(), t(".progress-bar").waypoint((function() {
    t(".progress-bar").css({
      animation: "animate-positive 1.8s",
      opacity: "1"
    })
  }), {
    offset: "100%"
  }), t.fn.countdown = function() {
    t(this).each((function() {
      var e = t(this),
        o = new Date(e.data("offer-date")).getTime();

      function n(t) {
        return e.find(t)
      }
      var a = setInterval((function() {
        var t = (new Date).getTime(),
          s = o - t,
          i = Math.floor(s / 864e5),
          r = Math.floor(s % 864e5 / 36e5),
          c = Math.floor(s % 36e5 / 6e4),
          l = Math.floor(s % 6e4 / 1e3);
        i < 10 && (i = "0" + i), r < 10 && (r = "0" + r), c < 10 && (c = "0" + c), l < 10 && (l = "0" + l), s < 0 ? (clearInterval(a), e.addClass("expired"), e.find(".message").css("display", "block")) : (n(".day").html(i), n(".hour").html(r), n(".minute").html(c), n(".seconds").html(l))
      }), 1e3)
    }))
  }, t(".counter-list").length && t(".counter-list").countdown();
  const y = {};

  function b() {
    const e = t(this),
      o = e.attr("src");
    if (!y[o]) {
      const e = t.Deferred();
      t.get(o, (o => {
        e.resolve(t(o).find("svg"))
      })), y[o] = e.promise()
    }
    y[o].then((o => {
      const n = t(o).clone();
      e.attr("id") && n.attr("id", e.attr("id")), e.attr("class") && n.attr("class", e.attr("class")), e.attr("style") && n.attr("style", e.attr("style")), e.attr("width") && (n.attr("width", e.attr("width")), e.attr("height") || n.removeAttr("height")), e.attr("height") && (n.attr("height", e.attr("height")), e.attr("width") || n.removeAttr("width")), n.insertAfter(e), e.trigger("svgInlined", n[0]), e.remove()
    }))
  }

  function w(e, o, n, a) {
    var s = e.text().split(o),
      i = "";
    s.length && (t(s).each((function(t, e) {
      i += '<span class="' + n + (t + 1) + '" style="--char-index:' + (t + 1) + '">' + e + "</span>" + a
    })), e.empty().append(i))
  }
  t.fn.inlineSvg = function() {
    return this.each(b), this
  }, t(".svg-img").inlineSvg(), document.addEventListener("DOMContentLoaded", (function() {
    document.querySelectorAll(".circular-progress").forEach((t => {
      const e = t.querySelector(".circle"),
        o = t.querySelector(".percentage"),
        n = parseInt(t.getAttribute("data-target"), 10) || 0;
      let a = 0;
      const s = () => {
        if (a <= n) {
          const t = 100 - a / 100 * 100;
          e.style.strokeDashoffset = t, o.textContent = a + "%", a++, requestAnimationFrame(s)
        }
      };
      s()
    }))
  })), t("#ship-to-different-address-checkbox").on("change", (function() {
    t(this).is(":checked") ? t("#ship-to-different-address").next(".shipping_address").slideDown() : t("#ship-to-different-address").next(".shipping_address").slideUp()
  })), t(".woocommerce-form-login-toggle a").on("click", (function(e) {
    e.preventDefault(), t(".woocommerce-form-login").slideToggle()
  })), t(".woocommerce-form-coupon-toggle a").on("click", (function(e) {
    e.preventDefault(), t(".woocommerce-form-coupon").slideToggle()
  })), t(".shipping-calculator-button").on("click", (function(e) {
    e.preventDefault(), t(this).next(".shipping-calculator-form").slideToggle()
  })), t('.wc_payment_methods input[type="radio"]:checked').siblings(".payment_box").show(), t('.wc_payment_methods input[type="radio"]').each((function() {
    t(this).on("change", (function() {
      t(".payment_box").slideUp(), t(this).siblings(".payment_box").slideDown()
    }))
  })), t(".rating-select .stars a").each((function() {
    t(this).on("click", (function(e) {
      e.preventDefault(), t(this).siblings().removeClass("active"), t(this).parent().parent().addClass("selected"), t(this).addClass("active")
    }))
  })), t(".quantity-plus").each((function() {
    t(this).on("click", (function(e) {
      e.preventDefault();
      var o = t(this).siblings(".qty-input"),
        n = parseInt(o.val(), 10);
      isNaN(n) || o.val(n + 1)
    }))
  })), t(".quantity-minus").each((function() {
    t(this).on("click", (function(e) {
      e.preventDefault();
      var o = t(this).siblings(".qty-input"),
        n = parseInt(o.val(), 10);
      !isNaN(n) && n > 1 && o.val(n - 1)
    }))
  })), t(".color-switch-btns button").each((function() {
    const e = t(this),
      o = e.data("color");
    e.css("--theme-color", o), e.on("click", (function() {
      const e = t(this).data("color");
      t("body").css("--theme-color", e)
    }))
  })), t(document).on("click", ".switchIcon", (function() {
    t(".color-scheme-wrap").toggleClass("active")
  })), t(".secondary-color-switch-btns button").each((function() {
    const e = t(this),
      o = e.data("secondary-color");
    e.css("--theme-color2", o), e.on("click", (function() {
      const e = t(this).data("secondary-color");
      t(":root").css("--theme-color2", e)
    }))
  }));
  var C = {
    init: function() {
      return this.each((function() {
        w(t(this), "", "char", "")
      }))
    },
    words: function() {
      return this.each((function() {
        w(t(this), " ", "word", " ")
      }))
    },
    lines: function() {
      return this.each((function() {
        var e = "eefec303079ad17405c889e092e105b0";
        w(t(this).children("br").replaceWith(e).end(), e, "line", "")
      }))
    }
  };
  if (t.fn.lettering = function(e) {
      return e && C[e] ? C[e].apply(this, [].slice.call(arguments, 1)) : "letters" !== e && e ? (t.error("Method " + e + " does not exist on jQuery.lettering"), this) : C.init.apply(this, [].slice.call(arguments, 0))
    }, t(".circle-title-anime").lettering(), t(document).on("mouseover", ".hover-item", (function() {
      t(this).addClass("item-active").siblings(".hover-item").removeClass("item-active")
    })), gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin), t("#smooth-wrapper").length && t("#smooth-content").length && ScrollSmoother.create({
      smooth: .9,
      effects: !0,
      smoothTouch: .1,
      ignoreMobileResize: !1
    }), t(".th_fade_anim").length > 0 && gsap.utils.toArray(".th_fade_anim").forEach((t => {
      let e = t.getAttribute("data-fade-offset") || 40,
        o = t.getAttribute("data-duration") || .75,
        n = t.getAttribute("data-fade-from") || "bottom",
        a = t.getAttribute("data-on-scroll") || 1,
        s = t.getAttribute("data-delay") || .15,
        i = {
          opacity: 0,
          ease: t.getAttribute("data-ease") || "power2.out",
          duration: o,
          delay: s,
          x: "left" == n ? -e : "right" == n ? e : 0,
          y: "top" == n ? -e : "bottom" == n ? e : 0
        };
      1 == a && (i.scrollTrigger = {
        trigger: t,
        start: "top 85%"
      }), gsap.from(t, i)
    })), t(".th--hover-item").length) {
    let e = function(t, e) {
      let o = new hoverEffect({
        parent: t.get(0),
        intensity: t.data("intensity") || void 0,
        speedIn: t.data("speedin") || void 0,
        speedOut: t.data("speedout") || void 0,
        easing: t.data("easing") || void 0,
        hover: t.data("hover") || void 0,
        image1: e.eq(0).attr("src"),
        image2: e.eq(0).attr("src"),
        displacementImage: t.data("displacement"),
        imagesRatio: e[0].height / e[0].width,
        hover: !1
      });
      t.closest(".th--hover-item").on("mouseenter", (function() {
        o.next()
      })).on("mouseleave", (function() {
        o.previous()
      }))
    };
    (function() {
      t(".th--hover-img").each((function() {
        let o = t(this),
          n = o.find("img"),
          a = n.eq(0);
        a[0].complete ? e(o, n) : a.on("load", (function() {
          e(o, n)
        }))
      }))
    })()
  }
  gsap.utils.toArray(".th-text-perspective").forEach((t => {
    const e = parseFloat(t.getAttribute("data-delay") || .5),
      o = gsap.timeline({
        scrollTrigger: {
          trigger: t,
          start: "top 85%",
          duration: 1.5,
          scrub: !1,
          markers: !1,
          toggleActions: "play none none none"
        }
      }),
      n = new SplitText(t, {
        type: "lines"
      });
    gsap.set(t, {
      perspective: 400
    }), n.split({
      type: "lines"
    }), o.from(n.lines, {
      duration: 1,
      delay: e,
      opacity: 0,
      rotationX: -80,
      force3D: !0,
      transformOrigin: "top center -50",
      stagger: .1
    })
  })), gsap.utils.toArray(".th-anim-trigger").forEach((t => {
    let e = t.querySelector(".th-anim-lr");
    e && gsap.to(e, {
      x: 300,
      scrollTrigger: {
        trigger: t,
        start: "top center",
        end: "+=2500",
        scrub: !0
      }
    })
  })), gsap.utils.toArray(".th-anim-trigger").forEach((t => {
    let e = t.querySelector(".th-anim-spin");
    e && gsap.to(e, {
      rotate: 360,
      ease: "none",
      scrollTrigger: {
        trigger: t,
        start: "top center",
        end: "+=2000",
        scrub: !0
      }
    })
  })), gsap.utils.toArray(".scroll-to-zoom").forEach((t => {
    gsap.to(t, {
      duration: 2,
      scale: 1,
      ease: "linear",
      scrollTrigger: {
        trigger: t,
        markers: !1,
        start: "top bottom",
        end: "top",
        scrub: 1
      }
    })
  })), t(document).on("click", ".donate-amount-button-list li", (function() {
    let e = t(this).data("amount");
    t(".donate_amount").val(e), t(".donate-amount-button").removeClass("active"), t(this).addClass("active")
  })), t(document).on("keyup", ".donate_amount", (function() {
    let e = t(this).val();
    t(".donate-amount-button").removeClass("active"), e && "20" !== e && "50" !== e && "100" !== e && "150" !== e && "200" !== e && t(".donate-amount-button:last-child").addClass("active")
  })), t(document).ready((function() {
    t(".work-process-list li").on("mouseenter", (function() {
      var e = t(this).index();
      t(".work-process-list li").each((function(o) {
        o <= e && t(this).addClass("dot-active")
      }))
    })), t(".work-process-list li").on("mouseleave", (function() {
      t(".work-process-list li").removeClass("dot-active")
    }))
  })), document.addEventListener("DOMContentLoaded", (function() {
    function t(t = document) {
      t.querySelectorAll(".hotspot-container").forEach((t => {
        const e = t.querySelectorAll(".hotspot-dot"),
          o = t.querySelectorAll(".location-hotspot-dot"),
          n = t.querySelector(".location-hotspot-dot1");
        n && (o.forEach((t => t.classList.remove("show"))), n.classList.add("show")), t.dataset.initialized || (t.dataset.initialized = "true", e.forEach(((e, n) => {
          e.addEventListener("mouseenter", (function() {
            o.forEach((t => t.classList.remove("show")));
            const e = t.querySelector(`.location-hotspot-dot${n + 1}`);
            e && e.classList.add("show")
          }))
        })), o.forEach((t => {
          t.addEventListener("mouseenter", (function() {
            this.classList.add("show")
          })), t.addEventListener("mouseleave", (function() {
            this.classList.remove("show")
          }))
        })))
      }))
    }
    t(), document.addEventListener("shown.bs.tab", (function(e) {
      const o = document.querySelector(e.target.getAttribute("data-bs-target"));
      o && setTimeout((() => {
        t(o)
      }), 50)
    })), document.addEventListener("click", (function(t) {
      t.target.closest(".hotspot-dot") || t.target.closest(".location-hotspot-dot") || document.querySelectorAll(".location-hotspot-dot").forEach((t => {
        t.classList.remove("show")
      }))
    }))
  }));
  document.querySelectorAll(".form-date").forEach((function(t) {
    t.addEventListener("focus", (function() {
      this.type = "date"
    })), t.addEventListener("blur", (function() {
      this.value || (this.type = "text")
    }))
  }));
  document.querySelectorAll(".form-time").forEach((function(t) {
    t.addEventListener("focus", (function() {
      this.type = "time"
    })), t.addEventListener("blur", (function() {
      this.value || (this.type = "text")
    }))
  }))
    document.addEventListener("click", function (event) {
      const openButton = event.target.closest("[data-donation-modal-open]");
      if (openButton) {
        event.preventDefault();
        const modal = document.getElementById("donationModal");
        if (modal) {
          modal.classList.add("is-open");
          modal.setAttribute("aria-hidden", "false");
          document.body.style.overflow = "hidden";
        }
      }

      if (event.target.closest("[data-donation-modal-close]")) {
        const modal = document.getElementById("donationModal");
        if (modal) {
          modal.classList.remove("is-open");
          modal.setAttribute("aria-hidden", "true");
          document.body.style.overflow = "";
        }
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        const modal = document.getElementById("donationModal");
        if (modal && modal.classList.contains("is-open")) {
          modal.classList.remove("is-open");
          modal.setAttribute("aria-hidden", "true");
          document.body.style.overflow = "";
        }
      }
    });
}(jQuery);