// GAMELOOP

run: function(options) {

  Game.loadImages(options.images, function(images) {

    var update = options.update,    
        render = options.render,    // Piirtää nykyisen kuvan
        step   = options.step,      
        now    = null,              // Tämän hetkinen aika
        last   = Util.timestamp(),  // Milloin viime kuva tapahtui
        dt     = 0,                 // Kauan viime kuvasta on aikaa
        gdt    = 0;

    function frame() {
      now = Util.timestamp();
      dt  = Math.min(1, (now - last) / 1000); // using requestAnimationFrame have to be able to handle large delta's caused when it 'hibernates' in a background or non-visible tab
      gdt = gdt + dt;
      while (gdt > step) {
        gdt = gdt - step;
        update(step);
      }
      render();
      last = now;
      requestAnimationFrame(frame);
    }
    frame(); // lets get this party started
  });
}