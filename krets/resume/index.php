<?php
/**
 * Automatically serves the latest PDF resume file from this directory.
 * Files are sorted in descending lexical order.
 */

$dir = __DIR__;
$files = glob($dir . '/*.pdf');

if ($files === false || empty($files)) {
    header("HTTP/1.1 404 Not Found");
    echo "No resume PDF found.";
    exit;
}

// Filter out alias file if named 'resume.pdf' to prevent self-matching if copied
$pdfFiles = array_values(array_filter($files, function($file) {
    return strtolower(basename($file)) !== 'resume.pdf';
}));

if (empty($pdfFiles)) {
    $pdfFiles = $files;
}

// Sort lexically in descending order so the latest dated filename comes first
rsort($pdfFiles, SORT_STRING);

$latestFile = $pdfFiles[0];
$filename = basename($latestFile);
$filesize = filesize($latestFile);

// Support optional inline view via query param ?inline=1, otherwise default to download attachment
$disposition = (isset($_GET['disposition']) && $_GET['disposition'] === 'inline') || isset($_GET['inline']) ? 'inline' : 'attachment';

header('Content-Type: application/pdf');
header('Content-Disposition: ' . $disposition . '; filename="' . addslashes($filename) . '"');
header('Content-Length: ' . $filesize);
header('Cache-Control: no-cache, must-revalidate');
header('Pragma: no-cache');

readfile($latestFile);
exit;
