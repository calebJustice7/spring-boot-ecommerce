package com.caleb.ecommerce.service;

import com.caleb.ecommerce.dto.Purchase;
import com.caleb.ecommerce.dto.PurchaseResponse;

public interface CheckoutService {
    PurchaseResponse placeOrder(Purchase purchase);
}
