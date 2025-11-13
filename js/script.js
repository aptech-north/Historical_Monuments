
// jQuery small scripts for interactivity
$(function(){
  // Lightbox
  $('#lightboxModal').on('show.bs.modal', function (event) {
    var trigger = $(event.relatedTarget);
    var img = trigger.data('img') || trigger.attr('href');
    $('#lightboxImage').attr('src', img);
  });

  // Feedback form handling (client-side)
  $('#feedbackForm').on('submit', function(e){
    e.preventDefault();
    var data = $(this).serializeArray();
    $('#feedbackResult').html('<div class="alert alert-success">Thank you! Your feedback has been recorded (demo).</div>');
    $(this)[0].reset();
  });
  
  // Smooth scrolling for internal links
  $('a.nav-link').on('click', function(e){
    var href = $(this).attr('href');
    if(href && href.startsWith('#')){
      e.preventDefault();
      $('html,body').animate({scrollTop: $(href).offset().top - 60}, 600);
    }
  });
});
