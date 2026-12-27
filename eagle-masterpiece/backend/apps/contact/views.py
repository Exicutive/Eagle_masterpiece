from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.views import APIView

from .serializers import ContactEnquiryCreateSerializer


class EnquiryRateThrottle(AnonRateThrottle):
    scope = "contact_enquiries"


class ContactEnquiryCreateView(APIView):
    permission_classes = (AllowAny,)
    throttle_classes = (EnquiryRateThrottle,)

    def post(self, request):
        serializer = ContactEnquiryCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"detail": "Enquiry received."}, status=status.HTTP_201_CREATED)
