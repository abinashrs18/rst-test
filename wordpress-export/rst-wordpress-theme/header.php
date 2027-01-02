<?php
if (!defined('ABSPATH')) {
    exit;
}
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <?php wp_head(); ?>
</head>
<body <?php body_class('bg-[#F6F8FA] text-[#0B1220] antialiased selection:bg-[#0F4C81] selection:text-white'); ?>>
<?php wp_body_open(); ?>
