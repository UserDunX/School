jQuery(document).ready(function($) {

	$(".home-slider").slick({
		autoplay: true,
		infinite: true,
		slidesToShow: 1,
		slidesToScroll: 1,
		swipeToSlide: true,
		arrows: true,
		dots: false,
		nextArrow: $('.home-slider-next'),
		prevArrow: $('.home-slider-prev'),
	});

	$("#guru-list").slick({
		autoplay: true,
		infinite: true,
		slidesToShow: 5,
		slidesToScroll: 5,
		arrows: true,
		dots: false,
		nextArrow: $('.guru-slider-next'),
		prevArrow: $('.guru-slider-prev'),
		responsive: [
		{
			breakpoint: 992,
			settings: {
				slidesToShow: 4,
				slidesToScroll: 4,
			},
		},
		{
			breakpoint: 768,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 3,
			},
		},
		{
			breakpoint: 576,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 2,
			},
		}
		],
	});

	$("#tendik-list").slick({
		autoplay: true,
		infinite: true,
		slidesToShow: 5,
		slidesToScroll: 5,
		arrows: true,
		dots: false,
		nextArrow: $('.tendik-slider-next'),
		prevArrow: $('.tendik-slider-prev'),
		responsive: [
		{
			breakpoint: 992,
			settings: {
				slidesToShow: 4,
				slidesToScroll: 4,
			},
		},
		{
			breakpoint: 768,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 3,
			},
		},
		{
			breakpoint: 576,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 2,
			},
		}
		],
	});

	$("#agenda-list").slick({
		autoplay: true,
		autoplaySpeed: 4000,
		infinite: true,
		slidesToShow: 3,
		slidesToScroll: 3,
		swipeToSlide: true,
		arrows: true,
		dots: false,
		nextArrow: $('.agenda-slider-next'),
		prevArrow: $('.agenda-slider-prev'),
		responsive: [
		{
			breakpoint: 769,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 2,
			},
		},
		{
			breakpoint: 576,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
			},
		}
		],
	});

	$("#fasilitas-list").slick({
		autoplay: true,
		autoplaySpeed: 3000,
		infinite: true,
		slidesToShow: 2,
		slidesToScroll: 2,
		swipeToSlide: true,
		arrows: true,
		dots: false,
		nextArrow: $('.fasilitas-list-next'),
		prevArrow: $('.fasilitas-list-prev'),
		responsive: [
		{
			breakpoint: 992,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
			},
		}
		],
	});

	$("#program-list").slick({
		autoplay: true,
		autoplaySpeed: 4000,
		infinite: true,
		slidesToShow: 2,
		slidesToScroll: 2,
		swipeToSlide: true,
		arrows: true,
		dots: false,
		nextArrow: $('.program-list-next'),
		prevArrow: $('.program-list-prev'),
		responsive: [
		{
			breakpoint: 768,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
			},
		}
		],
	});

	$("#ekskul-list").slick({
		autoplay: true,
		autoplaySpeed: 7000,
		infinite: true,
		slidesToShow: 3,
		slidesToScroll: 3,
		swipeToSlide: true,
		arrows: true,
		dots: false,
		nextArrow: $('.ekskul-slider-next'),
		prevArrow: $('.ekskul-slider-prev'),
		responsive: [
		{
			breakpoint: 768,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 2,
			},
		},
		{
			breakpoint: 576,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
			},
		}
		],
	});

	$("#testimoni-list").slick({
		autoplay: true,
		autoplaySpeed: 5000,
		infinite: true,
		slidesToShow: 3,
		slidesToScroll: 3,
		swipeToSlide: true,
		arrows: true,
		dots: false,
		nextArrow: $('.testimoni-slider-next'),
		prevArrow: $('.testimoni-slider-prev'),
		responsive: [
		{
			breakpoint: 768,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 2,
			},
		},
		{
			breakpoint: 576,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
			},
		}
		],
	});

	$(".single-slider-gallery").slick({
		autoplay: true,
		autoplaySpeed: 3000,
		infinite: true,
		slidesToShow: 1,
		slidesToScroll: 1,
		swipeToSlide: true,
		arrows: false,
		dots: false,
		asNavFor: '.small-single-slider-gallery'
	});

	$(".small-single-slider-gallery").slick({
		autoplay: true,
		autoplaySpeed: 3000,
		infinite: true,
		slidesToShow: 5,
		slidesToScroll: 5,
		swipeToSlide: true,
		arrows: false,
		dots: false,
		focusOnSelect: true,
		centerMode: true,
		asNavFor: '.single-slider-gallery',
		responsive: [
		{
			breakpoint: 575,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 3,
			},
		}
		],
	});

	$('.home-slider').on('beforeChange', function(event, slick, currentSlide, nextSlide){
		$('.home-slider .item-slide h3').hide();
		$('.home-slider .item-slide p').hide();
		$('.home-slider .item-slide .btn').hide();
		$('.home-slider .item-slide h3').removeClass('aos-init').removeClass('aos-animate');
		$('.home-slider .item-slide p').removeClass('aos-init').removeClass('aos-animate');
		$('.home-slider .item-slide .btn').removeClass('aos-init').removeClass('aos-animate');
	});

	$('.home-slider').on('afterChange', function(event, slick, currentSlide){
		$('.home-slider .item-slide h3').show(0);
		$('.home-slider .item-slide p').show(0);
		$('.home-slider .item-slide .btn').show(0);
		AOS.init();
	});

	AOS.init({
		duration: 800
	});

	// Menambahkan class untuk submenu
	$('.dropdown-menu > li > .dropdown-menu').parent().addClass('dropdown-submenu').find(' > .dropdown-item').attr('href', 'javascript:;').addClass('dropdown-toggle');

	// Logika untuk membuka/menutup submenu hingga level 4 atau lebih
	$('.dropdown-submenu > a').on("click", function(e) {
		var dropdown = $(this).next('.dropdown-menu');

		// Menutup dropdown lain yang sedang terbuka di level yang sama
		$(this).parent().siblings().find('.dropdown-menu').removeClass('show');

		// Menutup semua dropdown yang lebih dalam
		$(this).parent().find('.dropdown-menu').not(dropdown).removeClass('show');

		// Toggle dropdown saat ini
		dropdown.toggleClass('show');
		$(this).toggleClass('submenu-level3');
		e.stopPropagation();
	});

	// Menutup semua dropdown ketika dropdown utama ditutup
	$('.dropdown').on("hidden.bs.dropdown", function() {
		$('.dropdown-menu.show').removeClass('show');
	});

});