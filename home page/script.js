$(document).ready(function(){
  console.log("jQuery is ready!");

  $("#changeText").on("click", function(){
    $("#box1").text("Changed text");
    $("#box2").html("<strong>Box 2 HTML</strong>");
  });

  $("#styleBtn").on("click", function(){
    $(".box").css({"background":"#ffeeba","color":"#333","padding":"12px"});
  });

  $("#hideBtn").on("click", function(){ $("#para").hide(); });
  $("#showBtn").on("click", function(){ $("#para").show(); });
  $("#toggleBtn").on("click", function(){ $("#para").toggle(); });

  $("#fadeIn").on("click", function(){ $("#fadeImg").fadeIn(600); });
  $("#fadeOut").on("click", function(){ $("#fadeImg").fadeOut(600); });
  $("#fadeToggle").on("click", function(){ $("#fadeImg").fadeToggle(600); });

  $("#slideToggleBtn").on("click", function(){ $("#panel").slideToggle(300); });

  $("#addItem").on("click", function(){ $("#itemList").append("<li>New Item</li>"); });
  $("#removeItem").on("click", function(){ $("#itemList li:last").remove(); });

  $("#swapImg").on("click", function(){
    const src = $("#changeableImg").attr("src");
    const altSrc = "https://via.placeholder.com/150/FF0000/FFFFFF?text=Two";
    $("#changeableImg").attr("src", src.includes("0000FF") ? altSrc : "https://via.placeholder.com/150/0000FF/FFFFFF?text=One");
  });

  $("#changeHref").on("click", function(){
    const link = $("#dynamicLink");
    const cur = link.attr("href");
    link.attr("href", cur.includes("example") ? "https://w3schools.com" : "https://example.com");
    link.text(link.attr("href"));
  });

  $("#nameInput").on("input", function(){ $("#liveName").text($(this).val()); });
  $("#emailInput").on("input", function(){ $("#liveEmail").text($(this).val()); });

  $("#animateBasic").on("click", function(){
    $("#box").animate({width:"120px",height:"120px",left:"100px"},500);
  });

  $("#animateSeq").on("click", function(){
    $("#box").animate({left:"200px"},400)
             .animate({top:"80px"},400)
             .animate({width:"30px",height:"30px"},400)
             .animate({left:"0px",top:"0px",width:"60px",height:"60px"},400);
  });

  $("#animateCombo").on("click", function(){
    $("#box").animate({opacity:0.4,width:"140px",left:"150px",height:"140px"},800);
  });

  $("#resetBox").on("click", function(){
    $("#box").stop(true).css({left:0,top:0,opacity:1,width:"60px",height:"60px"});
  });

  $(".acc-title").on("click", function(){
    const content = $(this).next();
    $(".acc-content").not(content).slideUp(200);
    content.slideToggle(200);
  });
});