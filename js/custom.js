$(function () {
  let con01 = $("#con01").offset().top;
  let con02 = $("#con02").offset().top;
  let con03 = $("#con03").offset().top;
  let con04 = $("#con04").offset().top;
  console.log(con01, con02, con03, con04);

  $(window).on("scroll", function () {
    let scroll = $(this).scrollTop();
    console.log(scroll);
    if (scroll >= con02) {
      $("header").addclass("on");
    }
    if (scroll >= con01 && scroll < con02) {
      $(".lef li").eq(0).addClass("on");
    } else if (scroll >= con02 && scroll < con03) {
      $(".lef li").removeClass("on");
      $(".lef li").eq(1).addClass("on");
      $("#con02").addClass("on");
    } else if (scroll >= con03 && scroll < con04) {
      $(".lef li").removeClass("on");
      $(".lef li").eq(2).addClass("on");
      $("#con03").addClass("on");
    } else {
      $(".lef li").removeClass("on");
      $(".lef li").eq(3).addClass("on");
    }
  });
});
