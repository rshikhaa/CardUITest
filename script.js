$(document).ready(function () {

  $('.payment-option').click(function () {
    $('.payment-option').removeClass('active');

    $(this).addClass('active');

    var planText = $(this).text();
    if (planText.includes('With Security')) {


      $('.apply-link').parent().show();
    } else {

      $('.apply-link').parent().hide();
      $('#couponView').addClass('d-none');
    }
  });

  $('.apply-link').click(function () {
    
    $('#couponView').toggleClass('d-none');
  });
});
