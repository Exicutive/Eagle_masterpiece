from django.contrib import admin

from .models import Article, BlogCategory, Tag


@admin.register(BlogCategory)
class BlogCategoryAdmin(admin.ModelAdmin):
    list_display = ("title", "status", "ordering")
    list_filter = ("status",)
    prepopulated_fields = {"slug": ("title",)}
    search_fields = ("title", "description")


@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    prepopulated_fields = {"slug": ("title",)}
    search_fields = ("title",)


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ("title", "author", "category", "featured", "status", "published_at")
    list_filter = ("status", "featured", "category", "tags")
    list_select_related = ("author", "category")
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("created_at", "updated_at")
    search_fields = ("title", "excerpt", "content")
    filter_horizontal = ("tags", "related_articles")
