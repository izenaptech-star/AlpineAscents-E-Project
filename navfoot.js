const navbar = document.getElementById('navbar');

navbar.innerHTML = `  <div class="container-fluid" class="navbar">
    <a class="navbar-brand" href="#">
        <img src="Images/logo.jpg" alt="">
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse justify-content-center" id="navbarNavDropdown">
      <ul class="navbar-nav mx-auto">
        <li class="nav-item">
          <a class="nav-link" aria-current="page" href="index.html">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="about.html">About Us</a>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Expenditions
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="explore.html">Records</a></li>
            <li><a class="dropdown-item" href="explore.html">Organizations</a></li>
            <li><a class="dropdown-item" href="explore.html">Team Work</a></li>
          </ul>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="gallery.html">Gallery</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="Contact.html">Contact Us</a>
        </li>
      </ul>
    </div>
  </div>`


  const footer = document.getElementById('footer');
  footer.innerHTML = ` <section class="">
  <!-- Footer -->
  <footer class="bg-white text-dark text-center text-md-start">
    <!-- Grid container -->
    <div class="container p-4">
      <!--Grid row-->
      <div class="row">
        <!--Grid column-->
        <div class="col-lg-6 col-md-12 mb-4 mb-md-0">
          <h4 class="text-uppercase text-dark">Alpine Ascents</h4>

          <p>
        Unparalled Mountain Adventures
          </p>
          <img src="Images/logo.jpg" style="width : 100px; height : 100px;">
        </div>
        <!--Grid column-->

        <!--Grid column-->
        <div class="col-lg-3 col-md-6 mb-4 mb-md-0">
          <ul class="list-unstyled mb-0">
            <li>
              <a href="index.html" class="text-body" style="text-decoration : none;">Home</a>
            </li>
            <li>
              <a href="about.html" class="text-body" style="text-decoration : none;">About</a>
            </li>
            <li>
              <a href="explore.html" class="text-body" style="text-decoration : none;">Explore</a>
            </li>
          </ul>
        </div>
        <!--Grid column-->

        <!--Grid column-->
        <div class="col-lg-3 col-md-6 mb-4 mb-md-0">

          <ul class="list-unstyled">
            <li>
              <a href="gallery.html" class="text-body" style="text-decoration : none;">Gallery</a>
            </li>
            <li>
              <a href="contact.html" class="text-body" style="text-decoration : none;">Contact</a>
            </li>
            <li>
              <a href="details.html" class="text-body" style="text-decoration : none;">Details</a>
            </li>
          </ul>
        </div>
        <!--Grid column-->
      </div>
      <!--Grid row-->
    </div>
</section>`