# krets.com TODO

## Security cleanup (server)

- [ ] Delete `dropbox/` — `file-uploader-master/server/php.php` accepts any file type into a web-served `uploads/` dir (remote code execution risk)
- [ ] Delete source-leaking leftovers: `.index2.php.swp`, `index.php.bak20090930`, all `*.bak` / `index.html.bak*`, `boyle_heights.html.bak`
- [ ] Delete `t.php` (bare `phpinfo()`), plus server-only `test01.php`, `tmp_roots_vibe_replace.php`, `tmp.sh`
- [ ] Revoke the Flickr API key/secret/token hardcoded in `scan-my-photos_dont_share/for_mom.php` and `getToken_jkrets.php`; move the folder off the web root
- [ ] Remove `mark2_config.php` + `rcv.php` from server and git (DB creds committed; SQLi; uses removed `mysql_connect`); rotate/drop the `kretsbi_mark2` DB user
- [ ] Remove public logs/notes: `bashhistory.txt`, `eternalbashhistory.txt`, `error_log`, `backup_list.txt`, `u/*.log`, `u/error_log`
- [ ] `u/index.php`: remove the stray `print_r($matches)` before `header()`

## Robustness

- [ ] Make git the source of truth — pull down server-only content (`blog`, `ebooks`, `cxSd3s_ebooks`, `weather`, `magtag`, `transcribe`, `ai_tiles`, `Trace_tests`, `plates.html`, `plates_debug.html`, `moon_phase.html`, `chrome_gemini.html`, `googlef70aae5d7586acbd.html`, `jesse_kretschmer_resume_2026-09-04.pdf`, …), commit what's real, delete junk
- [ ] Deploy from GitHub: Action that rsyncs / `git pull`s over SSH on push to `main`
- [ ] Tidy web root: move `index_20xx*`, `20xx-xx-xx.html`, `test*`, `tmp*` into `/archive/` or delete
- [ ] Move large personal media (`.mov`, `.psd`, `.bmp`, `.mp3`) out of git / web root
- [ ] `.htaccess`: deny `*.bak *.swp *.log *.sh *.psd error_log` and dotfiles; `Options -Indexes`; basic security headers
- [ ] `.gitignore`: `*.swp`, `*.bak`, `*.log`, `error_log`, `untracked_files_backup.tar.gz`

## Client access (follow-ups)

- [ ] Add an `og:image` (e.g. a screenshot of the line field) so shared links get a preview
- [ ] `moonphases.html` now lives at moonphases.krets.com — replace the local page with a redirect (`.htaccess` 301)
- [ ] `/weather` on the server just 301s to weather.krets.com — nav now links there directly; the folder can be replaced by an `.htaccess` redirect
- [ ] `testpattern.html` now shows two hamburgers (site nav top-right, pattern menu bottom-left) — consider merging
- [ ] Decide whether `blocks/` should get the site nav (currently commented out; full-screen game)
