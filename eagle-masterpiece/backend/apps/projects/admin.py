from django.contrib import admin

from .models import Project, ProjectCategory, ProjectImage, ProjectObjective, ProjectOutcome


class ProjectObjectiveInline(admin.TabularInline): model = ProjectObjective; extra = 0
class ProjectOutcomeInline(admin.TabularInline): model = ProjectOutcome; extra = 0
class ProjectImageInline(admin.TabularInline): model = ProjectImage; extra = 0


@admin.register(ProjectCategory)
class ProjectCategoryAdmin(admin.ModelAdmin):
    list_display = ("title", "status", "ordering")
    list_filter = ("status",)
    prepopulated_fields = {"slug": ("title",)}
    search_fields = ("title", "description")


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    inlines = (ProjectObjectiveInline, ProjectOutcomeInline, ProjectImageInline)
    list_display = ("title", "category", "featured", "status", "published_at")
    list_filter = ("status", "featured", "category")
    list_select_related = ("category",)
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("created_at", "updated_at")
    search_fields = ("title", "summary", "overview", "challenge", "approach")
    filter_horizontal = ("related_projects",)


@admin.register(ProjectImage)
class ProjectImageAdmin(admin.ModelAdmin):
    list_display = ("project", "alt_text", "ordering")
    list_select_related = ("project",)
