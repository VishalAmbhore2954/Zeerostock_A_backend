1. 🔍 Search Logic (Theory)

The search functionality allows users to filter products dynamically using a query parameter (q) in the API request.

🧠 Concept

The API reads the search keyword from the request and compares it with product data to return only matching results.

⚙️ How It Works
Input Handling
The user provides a search keyword through the URL query parameter.
Example: searching for a product name like “shirt”.
Data Preparation
The API initially considers the complete list of products.
This ensures that filtering always starts from the full dataset.
Case-Insensitive Matching
Both the product name and the search keyword are converted to lowercase.
This avoids mismatches due to uppercase/lowercase differences.
Partial Matching
Instead of exact matching, the logic checks if the product name contains the search keyword.
This allows flexible search results.
Example:
Searching “shirt” will match “Blue Shirt” and “Red T-Shirt”.
Filtering Process
Each product is evaluated against the search condition.
Only products that satisfy the condition are included in the final result.
Response Generation
The filtered list is returned as the API response in JSON format.

⚠️ Important Points
The search is case-insensitive
It supports partial matching
If no query is provided, all products are returned
The search depends on exact text presence:
“shirt” works
“shirts” may not match unless handled separately


🎯 Summary

The search logic improves user experience by allowing flexible and dynamic filtering of products based on keywords, without requiring exact matches.



2. Added pagination for handle large dataset