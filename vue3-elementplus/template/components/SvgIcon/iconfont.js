;((window._iconfont_svg_string_5105103 =
  '<svg><symbol id="icon-gengduo" viewBox="0 0 1024 1024"><path d="M512 298.6496a85.3504 85.3504 0 1 0 0-170.6496 85.3504 85.3504 0 0 0 0 170.6496z"  ></path><path d="M512 512m-85.3504 0a85.3504 85.3504 0 1 0 170.7008 0 85.3504 85.3504 0 1 0-170.7008 0Z"  ></path><path d="M512 896a85.3504 85.3504 0 1 0 0-170.7008 85.3504 85.3504 0 0 0 0 170.7008z"  ></path></symbol></svg>'),
  (n => {
    var t = (e = (e = document.getElementsByTagName("script"))[e.length - 1]).getAttribute("data-injectcss"),
      e = e.getAttribute("data-disable-injectsvg")
    if (!e) {
      var o,
        i,
        d,
        a,
        c,
        s = function (t, e) {
          e.parentNode.insertBefore(t, e)
        }
      if (t && !n.__iconfont__svg__cssinject__) {
        n.__iconfont__svg__cssinject__ = !0
        try {
          document.write(
            "<style>.svgfont {display: inline-block;width: 1em;height: 1em;fill: currentColor;vertical-align: -0.1em;font-size:16px;}</style>"
          )
        } catch (t) {
          console && console.log(t)
        }
      }
      ;((o = function () {
        var t,
          e = document.createElement("div")
        ;((e.innerHTML = n._iconfont_svg_string_5105103),
          (e = e.getElementsByTagName("svg")[0]) &&
            (e.setAttribute("aria-hidden", "true"),
            (e.style.position = "absolute"),
            (e.style.width = 0),
            (e.style.height = 0),
            (e.style.overflow = "hidden"),
            (e = e),
            (t = document.body).firstChild ? s(e, t.firstChild) : t.appendChild(e)))
      }),
        document.addEventListener
          ? ~["complete", "loaded", "interactive"].indexOf(document.readyState)
            ? setTimeout(o, 0)
            : ((i = function () {
                ;(document.removeEventListener("DOMContentLoaded", i, !1), o())
              }),
              document.addEventListener("DOMContentLoaded", i, !1))
          : document.attachEvent &&
            ((d = o),
            (a = n.document),
            (c = !1),
            r(),
            (a.onreadystatechange = function () {
              "complete" == a.readyState && ((a.onreadystatechange = null), l())
            })))
    }
    function l() {
      c || ((c = !0), d())
    }
    function r() {
      try {
        a.documentElement.doScroll("left")
      } catch (t) {
        return void setTimeout(r, 50)
      }
      l()
    }
  })(window))
