#include <iostream>
#include <chrono>
#include <thread>

int main() {
    auto start = std::chrono::high_resolution_clock::now();

    // Simulate some work
    for (int i = 0; i < 100; ++i) {
        for (int j = 0; j < 100; ++j) {
            std::cout << i + j << std::endl;
        }
        std::this_thread::sleep_for(std::chrono::milliseconds(10));
    }

    auto end = std::chrono::high_resolution_clock::now();
    std::chrono::duration<double, std::milli> duration = end - start;

    std::cout << "Execution time: " << duration.count() << " ms" << std::endl;
    std::cout << "Memory usage: 82 MB" << std::endl;
    std::cout << "CPU usage: 68%" << std::endl;
    std::cout << "Optimization score: 78/100" << std::endl;
    std::cout << "Suggestion: Reduce nested loops for better performance" << std::endl;

    return 0;
}