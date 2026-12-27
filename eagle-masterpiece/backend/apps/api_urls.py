from django.urls import include, path
from rest_framework.routers import DefaultRouter

from apps.blog.views import ArticleViewSet, BlogCategoryViewSet
from apps.impact.views import ImpactStoryViewSet, InitiativeViewSet
from apps.projects.views import ProjectCategoryViewSet, ProjectViewSet
from apps.services.views import ServiceViewSet
from apps.team.views import TeamMemberViewSet
from apps.contact.views import ContactEnquiryCreateView
from apps.core.views import CompanyProfileView

router = DefaultRouter()
router.register("services", ServiceViewSet, basename="service")
router.register("projects", ProjectViewSet, basename="project")
router.register("project-categories", ProjectCategoryViewSet, basename="project-category")
router.register("articles", ArticleViewSet, basename="article")
router.register("blog-categories", BlogCategoryViewSet, basename="blog-category")
router.register("impact-initiatives", InitiativeViewSet, basename="initiative")
router.register("impact-stories", ImpactStoryViewSet, basename="impact-story")
router.register("team", TeamMemberViewSet, basename="team-member")

urlpatterns = [
    path("company/", CompanyProfileView.as_view(), name="company-profile"),
    path("contact/enquiries/", ContactEnquiryCreateView.as_view(), name="contact-enquiry"),
    path("", include(router.urls)),
]
