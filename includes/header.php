<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($page_title) ? $page_title : 'KMTC'; ?></title>
    <link rel="stylesheet" href="../styles.css">
</head>
<body>
    <header>
        <div style="display: flex; align-items: center; justify-content: center; gap: 1rem;">
          <img src="../logo .png.png" alt="KMTC Logo" class="logo">
          <h1 style="margin: 0; font-size: 2.8rem; background: linear-gradient(135deg, #ffffff, rgba(255,255,255,0.9)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; text-shadow: none;">Kenya Medical Training College</h1>
        </div>
    </header>
    <nav>
        <ul>
            <li><a href="../home.php">Home</a></li>
            <li><a href="../about.php">About</a></li>
            <li><a href="../application.php">Application</a></li>
            <li><a href="../courses.php">Courses</a></li>
            <li><a href="../contact.php">Contact</a></li>
        </ul>
    </nav>

