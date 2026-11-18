# Architecture rules

- Video gallery entries may declare portrait orientation; keep portrait videos contained on all screens so vertical uploads are not cropped.
- Keep the gallery to one mounted video with native thumbnail scrolling and explicit/swipe selection instead of a long scroll-pinned track, to avoid page-scroll lag and competing audio.
- Keep approved artwork in a typed design catalog and lazy-load its separate gallery page; an empty catalog must show an honest empty state, not invented portfolio work.
- Repair existing book PDFs with the reusable boundary-aware script in scripts/repair_book_overflow.py; wrap complete code lines and preserve vector artwork so revisions do not drop logos or clip content.
- Keep the featured hardware project in a lazy-loaded homepage section with native scrolling drawing tabs and an accessible image dialog; this preserves page performance and readable engineering artwork on phones.