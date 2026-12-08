
from rest_framework import serializers
from urllib.parse import urlparse

from .models import Product, Category


class ProductSerializer(serializers.ModelSerializer):
    instagram_post_url = serializers.URLField(required=False, allow_blank=True, allow_null=True, max_length=500)
    category = serializers.SlugRelatedField(
        slug_field="categoryName",
        queryset=Category.objects.all(),
    )

    vendor = serializers.StringRelatedField(read_only=True)
    followers = serializers.SerializerMethodField()
    views_count = serializers.SerializerMethodField()
    vendor_slug = serializers.SerializerMethodField()
    instagram_handle = serializers.SerializerMethodField()
    vendor_verified = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = "__all__"

    def get_views_count(self, obj):
        return obj.product_views.count()

    def get_followers(self, obj):
        from vendor.models import VendorFollow
        return VendorFollow.objects.filter(
            vendor=obj.vendor, customer__vendor_profile__isnull=True
        ).count()

    def get_vendor_slug(self, obj):
        return obj.vendor.store_slug if obj.vendor_id else None

    def get_instagram_handle(self, obj):
        return obj.vendor.instagram_handle if obj.vendor_id else None

    def get_vendor_verified(self, obj):
        return bool(obj.vendor_id and obj.vendor.verification_status == "verified")

    def validate_instagram_post_url(self, value):
        if not value:
            return value

        parsed = urlparse(value)
        host = (parsed.hostname or "").lower()
        path_parts = parsed.path.strip("/").split("/")
        if (
            parsed.scheme != "https"
            or host not in {"instagram.com", "www.instagram.com"}
            or len(path_parts) < 2
            or path_parts[0] not in {"p", "reel", "tv"}
            or not path_parts[1]
        ):
            raise serializers.ValidationError("Enter a direct Instagram post, reel, or video URL.")
        return value

    def validate(self, attrs):
        return attrs
