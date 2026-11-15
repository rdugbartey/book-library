import csv
import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "bookstore.settings")
django.setup()

from books.models import Book

added = 0
skipped = 0

with open("books.csv", newline="", encoding="utf-8-sig") as file:
    reader = csv.DictReader(file, delimiter="\t")

    for row in reader:
        book, created = Book.objects.get_or_create(
            title=row["title"].strip(),
            author=row["author"].strip(),
            defaults={"year": int(row["year"])}
        )

        if created:
            added += 1
            print(f"Added: {book.title}")
        else:
            skipped += 1
            print(f"Already exists: {book.title}")

print(f"\nImport complete. Added: {added}, Skipped: {skipped}")
print(f"Total books in database: {Book.objects.count()}")