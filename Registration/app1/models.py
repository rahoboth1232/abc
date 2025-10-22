from django.db import models
#Below
from django.contrib.auth.models import User

class Portfolio (models.Model):
    user=models.ForeignKey(User , on_delete=models.CASCADE)
    portfolio_name =models.CharField(max_length=100, default="My Portfolio")

class StockHolding(models.Model):
    portfolio = models.ForeignKey(Portfolio, on_delete =models.CASCADE , related_name="holdings")
    ticker = models.CharField(max_length=10)
    company_name = models.CharField(max_length=100, blank=True, null=True )
    quantity = models.PositiveIntegerField()
    buy_price = models.DecimalField(max_digits=12, decimal_places=2)
    current_price = models.DecimalField(max_digits=12, decimal_places=2, blank=True, null=True)
    total_investment = models.DecimalField(max_digits=14, decimal_places=2, blank=True, null=True)
    profit_loss = models.DecimalField(max_digits=14, decimal_places=2, blank=True, null=True)
    last_updated = models.DateTimeField(auto_now=True)



