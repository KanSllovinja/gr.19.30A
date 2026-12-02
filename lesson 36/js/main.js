$('#btn').click(function(){
    console.log($("#h1").text());
    $("#h1").text("ky esht grupi");
    $("#h1").append("19.30B");
});

$(window).ready(function(){
    alert("it is working");
});

$("btn2").on("click", function(){
    console.log("second button is clicked");
});

$("#myDiv").click(function(){
    $(this).addClass("clicked");
})
.find("span")
.attr("title", "hover over me");


$("#btn3").click(function(){
    $(".hidden").show('slow');
});

$("#btn4").click(function(){
    $("hidden").hide();
});

$("#square").click(function(){
    $("#square").animate({
        'width':'200px',
        'height': '200px'
    })
});

$(".testing").click(function(){

    $(".testing").animate({
        'left':'+=50px',
        'opacity': 0.25,
        'fontsize': '30px'
    },
    300,
    function(){
        console.log("Animation is complete");
    }
);
});