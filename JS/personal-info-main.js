function addScript(url) {
    document.write("<script language=javascript src=./config/config.js></script>");
}
addScript();

$(function () {
    if (config) {
        $(".log").html(config.log);
        $(".hero-details h2.name").text(config.name);
        $(".hero-details h2.username").text(config.username);
        $(".self-intro").html(config.welcome);
        $(".me").html(config.about);
        $(".gg.name").text(config.name);
        $(".job").text(config.job);
        $(".age").text(config.age);
        $(".phone").html(config.phone);
        $(".email").text(config.email);
        $(".address").html(config.address);
        $(".for-work").text(config.excpect_work);
        $(".profile-page .page-header").css("background-image", "url(" + config.url[0] + ")");
        $(".myphoto").attr("src", config.url[1]);
        $(".about-box").css("--about-box-color", config.about_box_color);
        $(".about-box-left").html(config.about_box_left_text);
        $(".about-box-right").html(config.about_box_right_text);
    }



    var h;

    $(window).resize(function () {
        h = $(".page-header").height() - $(".page-header .bg-primary").height();
    })

    if ($(window).scrollTop() >= $(".page-header").height() - $(".page-header .bg-primary").height()) {
        $(".page-header .bg-primary").css("cssText", "background-color:rgb(55 65 178)!important");
    }
    $(window).scroll(function () {
        h = $(".page-header").height() - $(".page-header .bg-primary").height();
        if ($(window).scrollTop() >= h) {
            $(".page-header .bg-primary").css("cssText", "background-color:rgb(55 65 178)!important");
        } else {
            $(".page-header .bg-primary").css("cssText", "background-color:rgba(0,0,0,0.20)!important");
        }
    });

    $(".self-intro").fadeIn(3000);
    $(".hvr-bounce-to-right").fadeIn(3000);

});