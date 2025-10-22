from django.contrib import admin
#below
from .models import Portfolio , StockHolding

admin.site.register(Portfolio)
admin.site.register(StockHolding)

# Register your models here.
