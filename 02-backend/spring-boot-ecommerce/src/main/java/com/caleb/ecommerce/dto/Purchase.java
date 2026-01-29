package com.caleb.ecommerce.dto;

import com.caleb.ecommerce.entity.Address;
import com.caleb.ecommerce.entity.Customer;
import com.caleb.ecommerce.entity.Order;
import com.caleb.ecommerce.entity.OrderItem;
import lombok.Data;

import java.util.Set;

@Data
public class Purchase {
    private Customer customer;
    private Address billingAddress;
    private Address shippingAddress;
    private Order order;
    private Set<OrderItem> orderItems;
}
